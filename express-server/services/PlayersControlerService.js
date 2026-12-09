/* eslint-disable no-unused-vars */
const Service = require('./Service');
const sql = require('../utils/db');

/**
* Criar o teu jogador
*
* players Players  (optional)
* returns Players
* */
const createPlayers = ({ players, player, body }) => new Promise(
  async (resolve, reject) => {
    try {
      const p = players || player || body;
      sql.query('INSERT INTO players (name, nick_name, position, shirt_number, nacionality, club_id, height_cm, weight_kg) Values(?,?,?,?,?,?,?,?)',
        [p.name, p.nick_name, p.position, p.shirt_number, p.nacionality, p.club_id, p.height_cm, p.weight_kg],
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
* Apagar o teu jogador
*
* id Long 
* no response value expected for this operation
* */
const deletePlayers = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('DELETE FROM players WHERE id = ?',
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
* Obter o teu jogador pretendido
*
* id Long 
* returns Players
* */
const retrievePlayers = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM players WHERE id = ?',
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
* Obter todos os teus jogadores
*
* returns List
* */
const retrivePlayers = () => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM players',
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
* Dar update ao teu jogador
*
* id Long 
* players Players 
* returns oas_any_type_not_mapped
* */
const updatePlayers = ({ id, players, player, body }) => new Promise(
  async (resolve, reject) => {
    try {
      const p = players || player || body;
      sql.query('UPDATE players SET name = ?, nick_name = ?, position = ?, shirt_number = ?, nacionality = ?, club_id = ?, height_cm = ?, weight_kg = ? WHERE id = ?',
        [p.name, p.nick_name, p.position, p.shirt_number, p.nacionality, p.club_id, p.height_cm, p.weight_kg, id],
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
  createPlayers,
  deletePlayers,
  retrievePlayers,
  retrivePlayers,
  updatePlayers,
};