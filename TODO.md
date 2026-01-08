# TODO: Implement Automatic Image Deletion on Product Update

## Steps to Complete:

1. [x] Add updateProduct function to src/controllers/addproduct/product.js
   - Retrieve existing product details
   - Delete old images if new images are provided
   - Update product in database

2. [x] Add update route to src/routes/addproduct/addproduct.js
   - Define PUT/PATCH route for product updates
   - Include multer middleware for file uploads

3. [x] Update controllers.js to export updateProduct function

4. [ ] Test the implementation
   - Verify image deletion works correctly
   - Test various update scenarios

## Progress:
- Controller function implemented with automatic image deletion
- Update route added with PUT method
- Export updated in controllers.js
