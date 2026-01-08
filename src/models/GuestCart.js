const mongoose = require('mongoose');

const guestCartSchema = new mongoose.Schema({
  guestId: {
    type: String,
    required: true,
    index: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

guestCartSchema.index({ guestId: 1, productId: 1 }, { unique: true });

module.exports = mongoose.model('GuestCart', guestCartSchema);
