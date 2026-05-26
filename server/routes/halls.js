const express = require('express');
const router = express.Router();
const db = require('../database');

// Get all halls
router.get('/', (req, res) => {
    db.all("SELECT * FROM halls", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Get specific hall
router.get('/:id', (req, res) => {
    db.get("SELECT * FROM halls WHERE id = ?", [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: 'Hall not found' });
        res.json(row);
    });
});

module.exports = router;
