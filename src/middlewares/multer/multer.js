const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ✅ Upload folder ka path sahi banate hain
const uploadPath = path.join("./src/uploads/");

// Agar folder exist nahi karta toh bana dete hain
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// ✅ Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath); // make sure uploadPath is absolute, e.g., path.join(__dirname, 'uploads')
  },
  filename: (req, file, cb) => {
    // Get file extension
    const extname = path.extname(file.originalname);

    // Generate unique filename
    const uniqueName = Date.now() + '-' + Math.floor(Math.random() * 1000) + extname;

    console.log('Uploading file as:', uniqueName);
    cb(null, uniqueName);
  }
});


// ✅ File filter (optional)
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /jpeg|jpg|png|gif/;
//   const extname = allowedTypes.test(
//     path.extname(file.originalname).toLowerCase()
//   );
//   const mimetype = allowedTypes.test(file.mimetype);

//   if (extname && mimetype) {
//     cb(null, true);
//   } else {
//     cb(new Error('Only images are allowed'));
//   }
// };

// ✅ Multer middleware
const upload = multer({
  storage,
  // fileFilter, // agar filter use karna hai
  limits: { fileSize: 5 * 1024 * 1024 } // 5 MB
});

module.exports = { upload };
