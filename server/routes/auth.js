const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// Signup
router.post('/signup', (req, res) => {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const userRole = role === 'admin' ? 'admin' : 'club';
    const hash = bcrypt.hashSync(password, 10);

    const stmt = db.prepare("INSERT INTO clubs (name, email, password_hash, role) VALUES (?, ?, ?, ?)");
    stmt.run(name, email, hash, userRole, function (err) {
        if (err) {
            if (err.message.includes('UNIQUE')) {
                return res.status(400).json({ error: 'Email already exists' });
            }
            return res.status(500).json({ error: err.message });
        }
        const token = jwt.sign({ id: this.lastID, email, name, role: userRole }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, club: { id: this.lastID, name, email, role: userRole } });
    });
    stmt.finalize();
});

// Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    db.get("SELECT * FROM clubs WHERE email = ?", [email], (err, club) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!club) return res.status(400).json({ error: 'Invalid credentials' });

        if (!bcrypt.compareSync(password, club.password_hash)) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: club.id, email: club.email, name: club.name, role: club.role }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, club: { id: club.id, name: club.name, email: club.email, role: club.role } });
    });
});

module.exports = router;
