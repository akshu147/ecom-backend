require('dotenv').config();
const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const Razorpay = require('razorpay'); // ✅ Add this line

// ✅ Allowed Origins
const allowedOrigins = [
  'http://localhost:3001',
  'http://localhost:5173',
  'http://localhost:3000',
  'https://ecommerce-three-dun-68.vercel.app'
];

// ✅ Middleware setup
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));


// ✅ CORS setup
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

// ✅ Static & Routes setup
app.use('/uploads', express.static(path.join(__dirname, 'src/uploads')));
const dataconnectionpool = require('./src/config/db');
const allroutes = require('./src/app');
app.use('/api', allroutes);

// ✅ Start server
app.listen(4000, () => {
  console.log('✅ Server is running on port 4000');
});
