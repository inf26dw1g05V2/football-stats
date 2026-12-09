/* eslint-disable no-unused-vars */
const Service = require('./Service');
const sql = require('../utils/db');

/**
* Criar as estatísticas do jogador
*
* playerStats PlayerStats  (optional)
* returns PlayerStats
* */
const createPlayerStats = ({ playerStats, player_stats, body }) => new Promise(
  async (resolve, reject) => {
    try {
      const ps = playerStats || player_stats || body;
      sql.query('INSERT INTO player_stats (match_id, player_id, minutes_played, goals, assists, yellow_cards, red_cards) Values(?,?,?,?,?,?,?)',
        [ps.match_id, ps.player_id, ps.minutes_played, ps.goals, ps.assists, ps.yellow_card, ps.red_card],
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
* Apagar as estatísticas do jogador
*
* id Long 
* no response value expected for this operation
* */
const deletePlayersStats = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('DELETE FROM player_stats WHERE id = ?',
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
* Obter as estatísticas pretendidas
*
* id Long 
* returns PlayerStats
* */
const retrievePlayerStats = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM player_stats WHERE id = ?',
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
* Obter todas as estatísticas
*
* returns List
* */
const retrivePlayerStats = () => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM player_stats',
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
* Dar update às estatísticas do jogador
*
* id Long 
* playerStats PlayerStats 
* returns oas_any_type_not_mapped
* */
const updatePlayerStats = ({ id, playerStats, player_stats, body }) => new Promise(
  async (resolve, reject) => {
    try {
      const ps = playerStats || player_stats || body;
      sql.query('UPDATE player_stats SET match_id = ?, player_id = ?, minutes_played = ?, goals = ?, assists = ?, yellow_cards = ?, red_cards = ? WHERE id = ?',
        [ps.match_id, ps.player_id, ps.minutes_played, ps.goals, ps.assists, ps.yellow_card, ps.red_card, id],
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
  createPlayerStats,
  deletePlayersStats,
  retrievePlayerStats,
  retrivePlayerStats,
  updatePlayerStats,
};