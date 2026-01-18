const { response } = require("express");
var feesServices = require("../services/fees_services");

const get_Fees_Slab = async (request, response) => {
  feesServices.getFeesSlab(request, response);
};

const create_Fees_Payment = async (request, response) => {
  feesServices.createFeesPayment(request, response);
};

const fetch_Fees_Data = async (request, response) => {
  feesServices.fetchFeesData(request, response);
};

const update_Fees = async (request, response) => {
  feesServices.updateFeesData(request, response);
};

const delete_Fees = async (request, response) => {
  feesServices.deleteFeesData(request, response);
};
module.exports = {
  get_Fees_Slab,
  create_Fees_Payment,
  fetch_Fees_Data,
  update_Fees,
  delete_Fees,
};
