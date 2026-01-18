const userServive = require("../services/user_services");

const createUser = async (request, response) => {
  userServive.createUser(request, response);
};

const getRole = async (request, response) => {
  userServive.getRole(request, response);
};

const getUsersData = async (request, response) => {
  userServive.getUsersData(request, response);
};

const updateUser = async (request, response) => {
  userServive.updateUser(request, response);
};
const deleteUsers = async (request, response) => {
  userServive.deleteUsers(request, response);
};

module.exports = {
  createUser,
  getRole,
  getUsersData,
  deleteUsers,
  updateUser,
};
