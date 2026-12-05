/* eslint-disable no-unused-vars */
const Service = require('./Service');
const sql = require('../utils/db');

/**
* Criar o teu Clube
*
* clubs Clubs  (optional)
* returns Clubs
* */
const createClubs = ({ clubs }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('INSERT INTO clubs (name, acronym, city, stadium, founded_date) Values(?,?,?,?,?)',
        [clubs.name, clubs.acronym, clubs.city, clubs.stadium, clubs.founded_date],
        (err, res) => {
          if (err) {
            console.log(err);
            reject(err);
          } else {
            console.log(res.insertId);
            const id = res.insertId;
            resolve(
              Service.successResponse({
                id,
              }),
            );
          }
        });
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Apagar o teu Clube
*
* id Long 
* no response value expected for this operation
* */
const deleteClubs = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('DELETE FROM clubs WHERE id = ?',
        [id],
        (err, res) => {
          if (err) {
            console.log(err);
            reject(err);
          } else {
            console.log(res);
            resolve(
              Service.successResponse({
                id,
              }),
            );
          }
        });
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Obter o teu Clube pretendido
*
* id Long 
* returns Clubs
* */
const retrieveClubs = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM clubs WHERE id = ?',
        [id],
        (err, res) => {
          if (err) {
            console.log(err);
            reject(err);
          } else {
            console.log(res);
            resolve(
              Service.successResponse(res[0]),
            );
          }
        });
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Obter todos os Clubes
*
* returns List
* */
const retriveClubs = () => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM clubs',
        (err, res) => {
          if (err) {
            console.log(err);
            reject(err);
          } else {
            console.log(res);
            resolve(
              Service.successResponse(res),
            );
          }
        });
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Dar update ao teu Clube
*
* id Long 
* clubs Clubs 
* returns oas_any_type_not_mapped
* */
const updateClubs = ({ id, clubs }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('UPDATE clubs SET name = ?, acronym = ?, city = ?, stadium = ?, founded_date = ? WHERE id = ?',
        [clubs.name, clubs.acronym, clubs.city, clubs.stadium, clubs.founded_date, id],
        (err, res) => {
          if (err) {
            console.log(err);
            reject(err);
          } else {
            console.log(res);
            resolve(
              Service.successResponse({
                id,
              }),
            );
          }
        });
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

module.exports = {
  createClubs,
  deleteClubs,
  retrieveClubs,
  retriveClubs,
  updateClubs,
};