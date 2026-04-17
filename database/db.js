// const sqlite3 = require('sqlite3').verbose();

// const db = new sqlite3.Database('./profiles.db');

// db.serialize(() => {
//     db.run(`
//             CREATE TABLE IF NOT EXISTS profiles (
//             id TEXT PRIMARY KEY,
//             name TEXT UNIQUE,
//             gender TEXT,
//             gender_probability REAL,
//             sample_size INTEGER,
//             age INTEGER,
//             age_group TEXT,
//             country_id TEXT,
//             country_probability REAL,
//             created_at TEXT
//             )
//         `);
// });

// module.exports = db;

const Database = require('better-sqlite3');

const db = new Database('profiles.db');

// Create table
db.exec(`
  CREATE TABLE IF NOT EXISTS profiles (
    id TEXT PRIMARY KEY,
    name TEXT UNIQUE,
    gender TEXT,
    gender_probability REAL,
    sample_size INTEGER,
    age INTEGER,
    age_group TEXT,
    country_id TEXT,
    country_probability REAL,
    created_at TEXT
  )
`);

module.exports = db;