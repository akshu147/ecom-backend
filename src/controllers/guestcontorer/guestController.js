const GuestUser = require('../../models/GuestUser');
const GuestCart = require('../../models/GuestCart');
const Product = require('../../models/Product');
const { v4: uuidv4 } = require('uuid');

// Add product to guest cart
const addToCart = async (req, res) => {
  try {
    const { guestId, productId, quantity = 1 } = req.body;

    if (!guestId || !productId) {
      return res.status(400).json({ error: 'Guest ID and Product ID are required' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    let cartItem = await GuestCart.findOne({ guestId, productId });
    
    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = new GuestCart({
        guestId,
        productId,
        quantity
      });
      await cartItem.save();
      
    }

    res.status(201).json({
      message: 'Product added to cart successfully',
      cartItem
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get guest cart with product details
const getCart = async (req, res) => {
  try {
    const { guestId } = req.params;

    const cartItems = await GuestCart.find({ guestId })
      .populate('productId', 'name price image description')
      .sort({ addedAt: -1 });

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.productId.price * item.quantity), 0);

    res.json({
      cartItems,
      totalItems,
      totalPrice
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update cart item quantity
const updateCartItem = async (req, res) => {
  try {
    const { guestId, productId, quantity } = req.body;

    const cartItem = await GuestCart.findOneAndUpdate(
      { guestId, productId },
      { quantity },
      { new: true }
    ).populate('productId', 'name price image');

    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.json({
      message: 'Cart item updated successfully',
      cartItem
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Remove item from cart
const removeFromCart = async (req, res) => {
  try {
    const { guestId, productId } = req.body;

    const result = await GuestCart.findOneAndDelete({ guestId, productId });

    if (!result) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.json({ message: 'Product removed from cart successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Clear entire cart
const clearCart = async (req, res) => {
  try {
    const { guestId } = req.params;

    await GuestCart.deleteMany({ guestId });

    res.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Generate new guest ID
const generateGuestId = (req, res) => {
  const guestId = uuidv4();
  res.json({ guestId });
};

module.exports = {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  generateGuestId
};
