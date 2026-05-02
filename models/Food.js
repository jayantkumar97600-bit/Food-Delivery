const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a food name'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Please provide a category']
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      validate: {
        validator: function(value) {
          return value > 0;
        },
        message: 'Price must be greater than 0'
      }
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Food', foodSchema);
