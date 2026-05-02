require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/food-delivery';

module.exports = {
  mongodbUri: MONGODB_URI,
  port: process.env.PORT || 5000
};
