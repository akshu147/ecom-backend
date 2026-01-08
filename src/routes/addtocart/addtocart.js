const express = require("express")
const { addtocart, fetchcartdata, cartitems } = require("../../controllers/controllers")
const cartroutes = express.Router()
cartroutes.post("/add-to-cart", addtocart)
cartroutes.get("/get-cart-items", cartitems)
module.exports = { cartroutes }
