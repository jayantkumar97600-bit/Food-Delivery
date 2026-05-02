/**
 * Test file to demonstrate API endpoints
 * Install: npm install axios
 * Run: node test.js
 */

const axios = require('axios');

const API_URL = 'http://localhost:5000';

// Helper function to make requests
const request = async (method, endpoint, data = null) => {
  try {
    const config = {
      method,
      url: `${API_URL}${endpoint}`,
      headers: { 'Content-Type': 'application/json' }
    };
    if (data) config.data = data;
    
    const response = await axios(config);
    console.log(`✓ ${method} ${endpoint}`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error(`✗ ${method} ${endpoint}`);
    console.error(error.response?.data || error.message);
    return null;
  }
};

// Test suite
const runTests = async () => {
  console.log('🍔 Food Delivery API Test Suite\n');

  // 1. Create food items
  console.log('--- CREATE FOOD ITEMS ---\n');
  const food1 = await request('POST', '/foods', {
    name: 'Chicken Biryani',
    category: 'Indian',
    price: 250,
    isAvailable: true
  });

  const food2 = await request('POST', '/foods', {
    name: 'Margherita Pizza',
    category: 'Italian',
    price: 400
  });

  const food3 = await request('POST', '/foods', {
    name: 'Pad Thai',
    category: 'Thai',
    price: 300,
    isAvailable: false
  });

  console.log('\n--- GET ALL FOODS ---\n');
  await request('GET', '/foods');

  console.log('\n--- GET AVAILABLE FOODS (BONUS) ---\n');
  await request('GET', '/foods/available');

  if (food1?.data?._id) {
    console.log('\n--- GET SPECIFIC FOOD ---\n');
    await request('GET', `/foods/${food1.data._id}`);

    console.log('\n--- UPDATE FOOD ---\n');
    await request('PUT', `/foods/${food1.data._id}`, {
      price: 300,
      isAvailable: false
    });

    console.log('\n--- DELETE FOOD ---\n');
    await request('DELETE', `/foods/${food1.data._id}`);

    console.log('\n--- GET ALL FOODS AFTER DELETE ---\n');
    await request('GET', '/foods');
  }

  console.log('\n✓ Tests completed!');
};

// Run tests
runTests();
