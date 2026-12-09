/**
 * The PlayersControlerController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/PlayersControlerService');
const createPlayers = async (request, response) => {
  await Controller.handleRequest(request, response, service.createPlayers);
};

const deletePlayers = async (request, response) => {
  await Controller.handleRequest(request, response, service.deletePlayers);
};

const retrievePlayers = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrievePlayers);
};

const retrivePlayers = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrivePlayers);
};

const updatePlayers = async (request, response) => {
  await Controller.handleRequest(request, response, service.updatePlayers);
};


module.exports = {
  createPlayers,
  deletePlayers,
  retrievePlayers,
  retrivePlayers,
  updatePlayers,
};
