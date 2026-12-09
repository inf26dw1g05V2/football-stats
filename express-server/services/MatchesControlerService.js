/* eslint-disable no-unused-vars */
const Service = require('./Service');
const sql = require('../utils/db');

/**
* Criar o teu Jogo
*
* matches Matches  (optional)
* returns Matches
* */
const createMatches = ({ matches, match, body }) => new Promise(
  async (resolve, reject) => {
    try {
      const m = matches || match || body;
      sql.query('INSERT INTO matches (home_club_id, away_club_id, match_date, stadium, round, home_goals, away_goals) Values(?,?,?,?,?,?,?)',
        [m.home_club_id, m.away_club_id, m.match_date, m.stadium, m.round, m.home_goals, m.away_goals],
        (err, res) => {
          if (err) {
            console.log(err);
            reject(Service.rejectResponse(err.message, 500));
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
* Apagar o teu Jogo
*
* id Long 
* no response value expected for this operation
* */
const deleteMatches = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('DELETE FROM matches WHERE id = ?',
        [id],
        (err, res) => {
          if (err) {
            console.log(err);
            reject(Service.rejectResponse(err.message, 500));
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
* Obter o teu Jogo pretendido
*
* id Long 
* returns Matches
* */
const retrieveMatches = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM matches WHERE id = ?',
        [id],
        (err, res) => {
          if (err) {
            console.log(err);
            reject(Service.rejectResponse(err.message, 500));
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
* Obter todos os Jogos
*
* returns List
* */
const retriveMatches = () => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM matches',
        (err, res) => {
          if (err) {
            console.log(err);
            reject(Service.rejectResponse(err.message, 500));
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
* Dar update ao teu Jogo
*
* id Long 
* matches Matches 
* returns oas_any_type_not_mapped
* */
const updateMatches = ({ id, matches, match, body }) => new Promise(
  async (resolve, reject) => {
    try {
      const m = matches || match || body;
      sql.query('UPDATE matches SET home_club_id = ?, away_club_id = ?, match_date = ?, stadium = ?, round = ?, home_goals = ?, away_goals = ? WHERE id = ?',
        [m.home_club_id, m.away_club_id, m.match_date, m.stadium, m.round, m.home_goals, m.away_goals, id],
        (err, res) => {
          if (err) {
            console.log(err);
            reject(Service.rejectResponse(err.message, 500));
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
  createMatches,
  deleteMatches,
  retrieveMatches,
  retriveMatches,
  updateMatches,
};