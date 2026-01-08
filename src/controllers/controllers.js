const { addProduct, updateProduct, getproduct, addtocart, cartitems} = require("./addproduct/product");
const { userragister, userlogin, sendotp, fetchtoken, regerateaccestoken, signupwithgoogle } = require("./Authcontorler/Auth");
const { payment_process } = require("./payment/paymet-gatway");
const { serachprodut } = require("./searchapi/searchapi");
const { userquery, getuserquery } = require("./usercontect/userquey");
module.exports = {

    userragister, //for user ragister
    userlogin, //for user login
    serachprodut,
    addProduct, //add product 
    updateProduct, //update product
    getproduct, //fetching all products
    userquery, //usr contect
    getuserquery, //fetch user contect queries
    sendotp,
    fetchtoken,
    regerateaccestoken,
    signupwithgoogle,
    addtocart,
    cartitems,
    payment_process
}
