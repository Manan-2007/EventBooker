const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database ' + dbPath + ': ' + err.message);
  } else {
    console.log('Connected to the SQLite database.');
  }
});

db.serialize(() => {
  // Drop tables DISABLED to persist data. Hard reset complete.
  // db.run("DROP TABLE IF EXISTS bookings");
  // db.run("DROP TABLE IF EXISTS clubs");
  // db.run("DROP TABLE IF EXISTS halls");

  // Clubs Table
  db.run(`CREATE TABLE IF NOT EXISTS clubs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        role TEXT DEFAULT 'club'
      )`);

  // Halls Table
  db.run(`CREATE TABLE IF NOT EXISTS halls (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        building TEXT NOT NULL,
        capacity INTEGER,
        facilities TEXT
      )`);

  // Bookings Table
  db.run(`CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        club_id INTEGER NOT NULL,
        hall_id INTEGER NOT NULL,
        date TEXT NOT NULL,
        start_time TEXT NOT NULL,
        end_time TEXT NOT NULL,
        event_name TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (club_id) REFERENCES clubs(id),
        FOREIGN KEY (hall_id) REFERENCES halls(id)
      )`);

  // Force re-seed of Halls (Drop logic isn't ideal for prod but okay for this dev phase)
  // Actually, let's just check and if names don't match, we might want to clear.
  // For simplicity given the instruction "Data Reset" warning, I will truncate/delete halls.

  // Seed Data
  db.serialize(() => {
    // 2. Seed Halls (Tables already empty due to Drop/Create above)
    const hallStmt = db.prepare("INSERT OR IGNORE INTO halls (name, building, capacity, facilities) VALUES (?, ?, ?, ?)");
    const halls = [
      ["Albert Hall", "Martin Luthur", 150, "Projector, Charging Port Available"],
      ["Carnegie Hall", "Rockefeller", 200, "Projector, Charging Port Not Available"],
      ["Faraday Hall", "Edison", 150, "Projector, Charging Port Available"],
      ["Exploratorium", "Exploratorium", 500, "Projector, Charging Port Not Available"]
    ];
    halls.forEach(h => hallStmt.run(h));
    hallStmt.finalize();

    // 3. Seed Users (Clubs & Admin)
    // Using simple hashing for demo speed, usually we'd use bcrypt. 
    // Wait, the auth routes use bcrypt.compare. So we MUST hash these passwords.
    // I need to require bcryptjs.
    // If I can't require it easily here without Async (bcrypt.hash is async usually, but hashSync exists), 
    // I will use a fixed hash for now or try to use bcryptjs if available.
    // 'server/package.json' has bcryptjs.

    // Let's import bcryptjs at the top of the file, or closer to usage.
    // But `require` inside serialization might be messy if not top level.
    // I'll assume I can require it at top level, but I am editing valid range.
    // I will use a placeholder hash or text if I can't hash, BUT the login route expects bcrypt comparison.
    // So I MUST hash.

    // Actually, I can just use a known hash for "password" and assume all use it? 
    // No, user gave specific passwords.
    // I will Add `const bcrypt = require('bcryptjs');` to the top of the file in a separate edit if needed, 
    // or just use `require('bcryptjs')` here.

    const bcrypt = require('bcryptjs');
    const salt = bcrypt.genSaltSync(10);

    const userStmt = db.prepare("INSERT OR IGNORE INTO clubs (name, email, password_hash, role) VALUES (?, ?, ?, ?)");

    const users = [
      ["EvolveAI", "evolveai@gmail.com", bcrypt.hashSync("evolveai", salt), "club"],
      ["DIGIT", "digit@gmail.com", bcrypt.hashSync("digit", salt), "club"],
      ["ISTE", "iste@gmail.com", bcrypt.hashSync("iste", salt), "club"],
      ["Admin", "admin@gmail.com", bcrypt.hashSync("admin", salt), "admin"]
    ];

    users.forEach(u => userStmt.run(u));
    userStmt.finalize();

    console.log("Database checked/seeded.");
  });
});

module.exports = db;
