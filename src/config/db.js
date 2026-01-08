
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',       // या तुम्हारा DB होस्ट
  user: 'root',            // MySQL यूजरनेम
  password: 'akshay2914', // पासवर्ड
  database: 'ECOMMERCE'    // डेटाबेस नाम
}).promise();

connection.connect(error => {
  if (error) {
    console.error('Database connection failed:', error);
    return;
  }
  console.log('Connected to MySQL database!');
});

module.exports = {
  connection
};



// created database ECOMMERCE

// connection.connect(err => {
//   if (err) {
//     console.error('Connection error:', err);
//     return;
//   }
//   console.log('Connected to MySQL server');

//   connection.query('CREATE DATABASE IF NOT EXISTS ECOMMERCE', (err, results) => {
//     if (err) {
//       console.error('Database creation error:', err);
//       return;
//     }
//     console.log('Database created or already exists');
//     connection.end();
//   });
// });

