const shopifyHelper = require("../helper/customerHelper");

const createCustomer = async (req, res) => {

  try {

    const customerData = {
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      email: req.body.email,
      password: req.body.password,
      password_confirmation: req.body.password
    };

    const customer = await shopifyHelper.createCustomer(customerData);
console.log("entered");
    return res.json({
      success: true,
      message: "Customer created successfully",
      customer: customer.customer,
    });

  } catch (error) {

    console.error(error.response?.data || error.message);

    return res.status(500).json({
      success: false,
      message: "Customer creation failed"
    });

  }

};

module.exports={createCustomer};