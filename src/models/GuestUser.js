const mongoose = require('mongoose');

const guestUserSchema = new mongoose.Schema({
  guestId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastActive: {
    type: Date,
    default: Date.now
  },
  cart: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GuestCart'
  }]
});

// Update lastActive on save
guestUserSchema.pre('save', function(next) {
  this.lastActive = Date.now();
  next();
});

module.exports = mongoose.model('GuestUser', guestUserSchema);
