const express = require("express");
const router = express.Router();

const customerController = require("../controller/createCustomerController");

router.post("/create-customer", customerController.createCustomer);

module.exports = router;