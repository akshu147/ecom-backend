const { table } = require('console')
const { connection } = require('../../config/db')
const fs = require('fs')
const path = require('path')

// controllers/productController.js
const addProduct = async (req, res) => {
  try {
    const file = req.files || {};
    const product = { ...req.body };
    const sku = product.sku;

    // 🔹 Check if product already exists
    const [rows] = await connection.query(
      "SELECT * FROM all_products WHERE sku = ?",
      [sku]
    );

    if (rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: "❌ Product already available",
      });
    }

    // 🔹 Assign filenames safely
    product.thumbnail = file.thumbnail?.[0]?.filename || null;
    product.product_images = file.product_images?.map((img) => img.filename) || [];
    product.imageAnimation =
      file.image_animation?.map((img) => img.filename) || [];

    // 🔹 Safe dimensions parsing
    let dimensions = "{}";
    try {
      if (product.dimensions) {
        dimensions = JSON.stringify(JSON.parse(product.dimensions));
      }
    } catch (e) {
      console.warn("⚠️ Invalid dimensions JSON, defaulting to {}");
    }

    // 🔹 Prepare SQL
    const sql = `
      INSERT INTO all_products (
        title, brand, category, description,
        discountPercentage, price, rating,
        availabilityStatus, returnPolicy, shippingInformation,
        sku, stock, minimumOrderQuantity, thumbnail,
        product_images, imageAnimation, warrantyInformation,
        weight, dimensions, tags, barcode, qrCode, status
      ) VALUES (
        ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?, ?, ?, ?
      )
    `;

    // 🔹 Prepare values
    const values = [
      product.title || null,
      product.brand || null,
      product.category || null,
      product.description || null,
      product.discountPercentage || null,
      product.price || null,
      product.rating || null,
      product.availabilityStatus || null,
      product.returnPolicy || null,
      product.shippingInformation || null,
      product.sku || null,
      product.stock || null,
      product.minimumOrderQuantity || null,
      product.thumbnail || null,
      JSON.stringify(product.product_images || []),
      JSON.stringify(product.imageAnimation || []),
      product.warrantyInformation || null,
      product.weight || null,
      dimensions,
      JSON.stringify(product.tags ? product.tags.split(",") : []),
      product.barcode || null,
      product.qrCode || null,
      product.status || "display",
    ];

    // 🔹 Execute insert
    await connection.query(sql, values);

    return res.status(200).json({
      success: true,
      message: "✅ Product added successfully",
    });
  } catch (err) {
    console.error("❌ Catch Error:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: err.message,
    });
  }
};


// Helper function to delete files
const deleteFile = filename => {
  if (filename) {
    const filePath = path.join(__dirname, '../../uploads', filename)
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath)
      console.log(`Deleted file: ${filename}`)
    } else {
      console.log(`File not found: ${filename}`)
    }
  }
}

const getproduct = async (req, res) => {
  try {
    const { _id } = req.query;
    const filepath = `${req.protocol}://${req.get("host")}/uploads`;

    if (_id) {
      // Get single product by ID
      const [rows] = await connection.query(
        "SELECT * FROM All_products WHERE id = ?",
        [_id]
      );

      if (rows.length === 0) {
        return res.status(404).json({ message: "Product not found" });
      }

      return res.status(200).json({
        message: "success",
        product: rows[0],
        filepath,
      });
    } else {
      // Get all products
      const [rows] = await connection.query("SELECT * FROM All_products");

      return res.status(200).json({
        message: "success",
        allproducts: rows,
        filepath,
      });
    }
  } catch (err) {
    console.error("Something went wrong", err);
    res.status(400).json({
      message: "something went wrong",
      error: err.message,
    });
  }
};


// Update product with automatic image deletion
const updateProduct = (req, res) => {
  try {
    const productId = req.params.id
    const file = { ...req.files }
    const product = { ...req.body }

    // First get the existing product to know which files to delete
    const getSql =
      'SELECT productImage, productAnimation, productGallery FROM All_products WHERE id = ?'

    connection.query(getSql, [productId], (err, results) => {
      if (err) {
        console.error(err)
        return res
          .status(500)
          .json({ success: false, message: 'Database error', error: err })
      }

      if (results.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: 'Product not found' })
      }

      const existingProduct = results[0]

      // Delete old files if new files are provided
      if (file.productImage && file.productImage[0]) {
        deleteFile(existingProduct.productImage)
        product.productImage = file.productImage[0].filename
      }

      if (file.imageAnimation && file.imageAnimation[0]) {
        deleteFile(existingProduct.productAnimation)
        product.productAnimation = file.imageAnimation[0].filename
      }

      if (file.imageGallery && file.imageGallery.length > 0) {
        // Delete old gallery images
        const oldGallery = JSON.parse(existingProduct.productGallery || '[]')
        oldGallery.forEach(img => deleteFile(img))

        // Set new gallery images
        product.productgallary = file.imageGallery.map(img => img.filename)
      }

      // Convert gallery array to JSON string for MySQL if it exists
      const galleryJSON = product.productgallary
        ? JSON.stringify(product.productgallary)
        : existingProduct.productGallery

      // Build SQL query dynamically based on provided fields
      let updateFields = []
      let updateValues = []

      const fieldMappings = {
        productName: product.productName,
        productCategory: product.productCategory
          ? JSON.stringify(product.productCategory)
          : undefined,
        productDescription: product.productDescription,
        shortDescription: product.shortDescription,
        price: product.price,
        stock: product.stock,
        sku: product.sku,
        discount: product.discount,
        weight: product.weight,
        dimensions: product.dimensions,
        tags: product.tags,
        productImage: product.productImage,
        productAnimation: product.productAnimation,
        productGallery: galleryJSON,
        parentCategory: product.parentCategory,
        categoryDescription: product.categoryDescription
      }

      Object.entries(fieldMappings).forEach(([field, value]) => {
        if (value !== undefined) {
          updateFields.push(`${field} = ?`)
          updateValues.push(value)
        }
      })

      if (updateFields.length === 0) {
        return res
          .status(400)
          .json({ success: false, message: 'No fields to update' })
      }

      updateValues.push(productId)

      const updateSql = `UPDATE products SET ${updateFields.join(
        ', '
      )} WHERE id = ?`

      connection.query(updateSql, updateValues, (err, result) => {
        if (err) {
          console.error(err)
          return res
            .status(500)
            .json({ success: false, message: 'Database error', error: err })
        }

        if (result.affectedRows === 0) {
          return res
            .status(404)
            .json({ success: false, message: 'Product not found' })
        }

        res
          .status(200)
          .json({ success: true, message: 'Product updated successfully' })
      })
    })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({
      success: false,
      message: 'Something went wrong',
      error: err.message
    })
  }
}



const addtocart = async (req, res) => {
  try {
    const product = req.body;

    // Ensure numbers
    const userId = parseInt(product.user_id);
    const productId = parseInt(product.product_id);
    const price = parseFloat(product.price);
    const quantity = parseInt(product.quantity || 1);
    const title = product.title;
    const image = product.image;

    // Check if product already in cart
    const [rows] = await connection.query(
      "SELECT * FROM cart WHERE user_id = ? AND product_id = ?",
      [userId, productId]
    );

    if (rows.length > 0) {
      // Product exists → increment quantity

      await connection.query(
        "UPDATE cart SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?",
        [quantity, userId, productId]
      );
    } else {
      // Insert new product
      await connection.query(
        "INSERT INTO cart (user_id, product_id, title, price, quantity, image) VALUES (?, ?, ?, ?, ?, ?)",
        [userId, productId, title, price, quantity, image]
      );
    }

    res.status(200).json({ message: "Product added/updated in cart ✅" });
  } catch (err) {
    console.log(err.message);
    res.status(400).json({ message: "Something went wrong", error: err.message });
  }
};



const cartitems = async (req, res) => {
  try {
    const {_id} = req.query
    const [rows] = await connection.query("SELECT * FROM cart where user_id = ?", [_id]);
    console.log(rows);
    res.status(200).json({
      message: "Cart items fetched successfully",
      data: rows,
    });
  } catch (err) {
    console.error("Error fetching cart items:", err.message);
    res.status(400).json({
      message: "Something went wrong",
      error: err.message,
    });
  }
};


// const updateCartItemQuantity = async (req, res) => {
//   try {
//     const { id } = req.params; // cart item id
//     const { quantity } = req.body;

//     if (!quantity || quantity <= 0) {
//       return res.status(400).json({ message: "Quantity must be greater than 0" });
//     }

//     const query = "UPDATE cart SET quantity = ? WHERE id = ?";
    
//     db.query(query, [quantity, id], (err, result) => {
//       if (err) {
//         console.error(err);
//         return res.status(500).json({ message: "Database error", error: err });
//       }

//       if (result.affectedRows === 0) {
//         return res.status(404).json({ message: "Cart item not found" });
//       }

//       res.status(200).json({ message: "Quantity updated successfully" });
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };




module.exports = { addProduct, updateProduct, getproduct, addtocart, cartitems}




