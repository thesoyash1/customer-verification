const axios = require("axios");

const createCustomer = async (customerData) => {

  const accessToken=process.env.accessToken;
  const url = `https://soyash-om.myshopify.com/admin/api/2026-04/customers.json`;

  const response = await axios.post(
    url,
    {
      customer: customerData
    },
    {
      headers: {
        "X-Shopify-Access-Token": accessToken,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data;
};

module.exports = {
  createCustomer
};