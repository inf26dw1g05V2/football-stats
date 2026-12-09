/**
 * The ClubsControlerController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/ClubsControlerService');
const createClubs = async (request, response) => {
  await Controller.handleRequest(request, response, service.createClubs);
};

const deleteClubs = async (request, response) => {
  await Controller.handleRequest(request, response, service.deleteClubs);
};

const retrieveClubs = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrieveClubs);
};

const retriveClubs = async (request, response) => {
  await Controller.handleRequest(request, response, service.retriveClubs);
};

const updateClubs = async (request, response) => {
  await Controller.handleRequest(request, response, service.updateClubs);
};


module.exports = {
  createClubs,
  deleteClubs,
  retrieveClubs,
  retriveClubs,
  updateClubs,
};
