const express = require("express")
const { addProduct, updateProduct, getproduct } = require("../../controllers/controllers")
const { upload } = require("../../middlewares/multer/multer")
const productroutes = express.Router()
productroutes.post(
  "/add-product",
  upload.fields([
    { name: "thumbnail", maxCount: 5 },
    { name: "product_images", maxCount: 5 },
    { name: "image_animation", maxCount: 5 }
  ]),
  addProduct
);


productroutes.put(
  "/update-product/:id",
  upload.fields([
    { name: "thumbnail", maxCount: 5 },
    { name: "product_images", maxCount: 5 },
    { name: "image_animation", maxCount: 5 }
  ]),
  updateProduct
);
productroutes.get("/get-products", getproduct)


module.exports = { productroutes }
