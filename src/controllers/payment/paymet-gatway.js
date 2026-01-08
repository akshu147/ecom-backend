
require("dotenv").config()
const { instance } = require("../../config/razorpay");


const payment_process = async(req, res)=> {
  const { amount, currency = 'INR' } = req.body;
  console.log(amount,'gandu')

  const options = {
    amount: amount * 100, // paise me bhejna hai
    currency,
    receipt: "receipt_order_" + new Date().getTime(),
    payment_capture: 1
  };

  try {
    const order = await instance.orders.create(options);
      // order, process.env.live_key_id

    res.status(200).json({
      order:order, key_id:process.env.live_key_id
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error creating order", error });
  }

}
module.exports = {payment_process}













