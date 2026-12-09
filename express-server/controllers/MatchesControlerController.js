/**
 * The MatchesControlerController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/MatchesControlerService');
const createMatches = async (request, response) => {
  await Controller.handleRequest(request, response, service.createMatches);
};

const deleteMatches = async (request, response) => {
  await Controller.handleRequest(request, response, service.deleteMatches);
};

const retrieveMatches = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrieveMatches);
};

const retriveMatches = async (request, response) => {
  await Controller.handleRequest(request, response, service.retriveMatches);
};

const updateMatches = async (request, response) => {
  await Controller.handleRequest(request, response, service.updateMatches);
};


module.exports = {
  createMatches,
  deleteMatches,
  retrieveMatches,
  retriveMatches,
  updateMatches,
};
