const express = require('express');
const router = express.Router();
const db = require('../database');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// Middleware to verify token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Get bookings (filter by hall_id, date range, etc.)
router.get('/', (req, res) => {
    const { hall_id, date, start_date, end_date } = req.query;
    let query = "SELECT b.*, c.name as club_name FROM bookings b JOIN clubs c ON b.club_id = c.id";
    let params = [];
    let conditions = [];

    if (hall_id) {
        conditions.push("hall_id = ?");
        params.push(hall_id);
    }

    if (start_date && end_date) {
        conditions.push("date >= ? AND date <= ?");
        params.push(start_date);
        params.push(end_date);
    } else if (date) {
        conditions.push("date = ?");
        params.push(date);
    }

    if (conditions.length > 0) {
        query += " WHERE " + conditions.join(" AND ");
    }

    // Optional: Return my bookings if requested? 
    // Usually user context might be needed if "my bookings" is a specific filter, 
    // but for now the MyBookings page can just request all bookings for its club_id or filter on client side.
    // Actually, good practice to filter on server. Let's add club_id support in query if needed, or separate route.
    // For now, let's just allow fetching all or filtering by standard params.
    if (req.query.club_id) {
        if (conditions.length > 0) query += " AND b.club_id = ?";
        else query += " WHERE b.club_id = ?";
        params.push(req.query.club_id);
    }

    console.log("Executing Query:", query);
    console.log("Params:", params);

    db.all(query, params, (err, rows) => {
        if (err) {
            console.error("SQL Error:", err);
            return res.status(500).json({ error: err.message });
        }
        console.log(`Found ${rows.length} bookings.`);
        res.json(rows);
    });
});

// Create booking
router.post('/', authenticateToken, (req, res) => {
    const { hall_id, date, start_time, end_time, event_name } = req.body;
    const club_id = req.user.id;

    if (!hall_id || !date || !start_time || !end_time || !event_name) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const conflictQuery = `
    SELECT * FROM bookings 
    WHERE hall_id = ? 
    AND date = ? 
    AND (
      (start_time < ? AND end_time > ?)
    )
  `;

    db.get(conflictQuery, [hall_id, date, end_time, start_time], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (row) {
            return res.status(409).json({ error: 'Time slot overlaps with an existing booking' });
        }

        const insert = db.prepare("INSERT INTO bookings (club_id, hall_id, date, start_time, end_time, event_name) VALUES (?, ?, ?, ?, ?, ?)");
        insert.run(club_id, hall_id, date, start_time, end_time, event_name, function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID, club_id, hall_id, date, start_time, end_time, event_name });
        });
        insert.finalize();
    });
});

// Delete booking
router.delete('/:id', authenticateToken, (req, res) => {
    const bookingId = req.params.id;
    console.log("Received DELETE request for Booking ID:", bookingId); // Debug Log
    const userRole = req.user.role;
    const userId = req.user.id; // club_id

    // Check if booking exists and belongs to user (or user is admin)
    const query = "SELECT * FROM bookings WHERE id = ?";
    db.get(query, [bookingId], (err, booking) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!booking) return res.status(404).json({ error: 'Booking not found' });

        // Logic: Admin can delete any? Or just Clubs delete their own?
        // Requirement: "have the option to cancel and remove the event booking which was done earlier"
        // Implicitly implies the creator can remove it.
        if (userRole !== 'admin' && booking.club_id !== userId) {
            return res.status(403).json({ error: 'You can only cancel your own bookings.' });
        }

        db.run("DELETE FROM bookings WHERE id = ?", [bookingId], function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Booking cancelled successfully' });
        });
    });
});

module.exports = router;
