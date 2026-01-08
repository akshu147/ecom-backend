require('dotenv').config()
const Razorpay = require('razorpay');
require('dotenv').config();

const instance = new Razorpay({
  key_id: process.env.live_key_id,
  key_secret: process.env.live_key_sicret, // spelling fix: 'secret', not 'sicret'
});

module.exports = {instance}
// console.table([process.env.live_key_sicret, process.env.live_key_id,"lund"]);