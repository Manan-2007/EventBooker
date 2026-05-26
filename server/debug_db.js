const db = require('./database');

// Wait for connection/serialization
setTimeout(() => {
    console.log("--- DEBUGGING DATABASE ---");

    db.serialize(() => {
        // 1. Check Halls (Verify Specs & Count)
        db.all("SELECT * FROM halls", (err, rows) => {
            if (err) console.error("Halls Error:", err);
            else {
                console.log(`\n--- Halls (Count: ${rows.length}) ---`);
                rows.forEach(r => console.log(`[${r.id}] ${r.name} | ${r.building} | Cap: ${r.capacity} | ${r.facilities}`));
            }
        });

        // 2. Check Bookings with Club Names
        const bookingQuery = `
            SELECT b.id, b.event_name, b.date, b.start_time, c.name as club_name, h.name as hall_name 
            FROM bookings b 
            JOIN clubs c ON b.club_id = c.id 
            JOIN halls h ON b.hall_id = h.id
            ORDER BY b.date, b.start_time
        `;
        db.all(bookingQuery, (err, rows) => {
            if (err) console.error("Bookings Error:", err);
            else {
                console.log(`\n--- Bookings (Count: ${rows.length}) ---`);
                if (rows.length === 0) console.log("NO BOOKINGS FOUND.");
                rows.forEach(r => console.log(`[${r.id}] ${r.date} ${r.start_time}: "${r.event_name}" by ${r.club_name} in ${r.hall_name}`));
            }
        });
    });

}, 1000);
