# Quick Start Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or accessible via connection string)

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database (Optional)
Edit `.env` file if using a remote MongoDB instance:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food-delivery
```

Default is: `mongodb://localhost:27017/food-delivery`

### 3. Start the Server
```bash
npm start
```

Output should show:
```
MongoDB connected successfully
Server running on port 5000
```

### 4. Test the API

#### Option A: Using cURL
```bash
# Create a food item
curl -X POST http://localhost:5000/foods \
  -H "Content-Type: application/json" \
  -d '{"name":"Biryani","category":"Indian","price":250}'

# Get all foods
curl http://localhost:5000/foods

# Get available foods
curl http://localhost:5000/foods/available
```

#### Option B: Using Node Test Script
```bash
npm install axios  # if not already installed
node test.js
```

#### Option C: Using Postman
- Import requests into Postman
- Test each endpoint manually

## Project Structure

```
food delivery api/
├── models/
│   └── Food.js              # Mongoose schema
├── config.js                # Configuration
├── server.js                # Main Express server
├── test.js                  # Test script
├── package.json             # Dependencies
├── .env                     # Environment variables
├── .gitignore              # Git ignore
└── README.md               # Full documentation
```

## Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/foods` | Create a food item |
| GET | `/foods` | Get all foods |
| GET | `/foods/:id` | Get a specific food |
| GET | `/foods/available` | Get available foods (bonus) |
| PUT | `/foods/:id` | Update a food item |
| DELETE | `/foods/:id` | Delete a food item |

## Validation Rules

✓ `name` - Required, string
✓ `category` - Required, string  
✓ `price` - Required, number > 0
✓ `isAvailable` - Optional, boolean (default: true)

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running: `mongod`
- Or update `MONGODB_URI` in `.env`

**Port Already in Use:**
- Change `PORT` in `.env`
- Default is 5000

**Module Not Found:**
- Run `npm install` again
- Check node_modules exists

## Development Mode

For auto-restart on file changes:
```bash
npm run dev
```

Requires `nodemon` (included in devDependencies)
