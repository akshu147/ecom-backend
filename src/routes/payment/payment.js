const express = require("express")
const { payment_process } = require("../../controllers/controllers")
const paymentroutes = express.Router()
paymentroutes.post("/payment-process",payment_process)
module.exports = { paymentroutes }