const db = require("./db");

function insertProfile(profile) {
     return new Promise((resolve, reject) => {
         const sql = `
            INSERT INTO profiles 
            (id, name, gender, gender_probability, sample_size, age, age_group, country_id, country_probability, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.run(
            sql, [
                profile.id,
                profile.name,
                profile.gender,
                profile.gender_probability,
                profile.sample_size,
                profile.age,
                profile.age_group,
                profile.country_id,
                profile.country_probability,
                profile.created_at
            ],

             function (err) {
                if (err) return reject(err);
                resolve(profile);
             }
        )

     });
}

function findByName(name) {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM profiles WHERE name = ?`,
      [name],
      (err, row) => {
        if (err) return reject(err);
        resolve(row);
      }
    );
  });
}

function findById(id) {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM profiles WHERE id = ?`,
      [id],
      (err, row) => {
        if (err) return reject(err);
        resolve(row);
      }
    );
  });
}

function getAll(filters = {}) {
  return new Promise((resolve, reject) => {
    let query = "SELECT * FROM profiles WHERE 1=1";
    const params = [];

    if (filters.gender) {
      query += " AND LOWER(gender) = LOWER(?)";
      params.push(filters.gender);
    }

    if (filters.country_id) {
      query += " AND LOWER(country_id) = LOWER(?)";
      params.push(filters.country_id);
    }

    if (filters.age_group) {
      query += " AND LOWER(age_group) = LOWER(?)";
      params.push(filters.age_group);
    }

    db.all(query, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

function deleteProfile(id) {
  return new Promise((resolve, reject) => {
    db.run(
      `DELETE FROM profiles WHERE id = ?`,
      [id],
      function (err) {
        if (err) return reject(err);
        resolve(this.changes > 0);
      }
    );
  });
}

module.exports = {
  insertProfile,
  findByName,
  findById,
  getAll,
  deleteProfile
};