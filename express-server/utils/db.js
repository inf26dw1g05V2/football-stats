/* eslint-disable linebreak-style */
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Yamata10.',
  database: process.env.DB_NAME || 'football_stats',
  allowPublicKeyRetrieval: true,
  dateStrings: true,
});

connection.connect((err) => {
  if (err) {
    console.log('Error on database connection.');
    throw err;
  }
  console.log('Database connection active.');
});

module.exports = connection;
