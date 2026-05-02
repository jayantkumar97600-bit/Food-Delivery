# Food Delivery API

A REST API for managing food items built with Express, MongoDB, and Mongoose.

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is running on your machine or update `MONGODB_URI` in `.env`

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## API Endpoints

### Create a Food Item
**POST** `/foods`

Request body:
```json
{
  "name": "Chicken Biryani",
  "category": "Indian",
  "price": 250,
  "isAvailable": true
}
```

### Get All Food Items
**GET** `/foods`

### Get a Specific Food Item
**GET** `/foods/:id`

### Update a Food Item
**PUT** `/foods/:id`

Request body (only include fields you want to update):
```json
{
  "price": 300,
  "isAvailable": false
}
```

### Delete a Food Item
**DELETE** `/foods/:id`

### Get All Available Food Items (Bonus)
**GET** `/foods/available`

Returns only food items where `isAvailable` is `true`.

## Schema

```javascript
{
  _id: ObjectId,
  name: String (required),
  category: String (required),
  price: Number (required, must be > 0),
  isAvailable: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

## Constraints

- All fields are required except `isAvailable`
- Default value of `isAvailable` is `true`
- `price` must be greater than 0
- `name` and `category` are trimmed of whitespace

## Example Usage

```bash
# Create a food item
curl -X POST http://localhost:5000/foods \
  -H "Content-Type: application/json" \
  -d '{"name":"Pizza","category":"Italian","price":400}'

# Get all foods
curl http://localhost:5000/foods

# Get available foods only
curl http://localhost:5000/foods/available

# Get a specific food (replace ID with actual food ID)
curl http://localhost:5000/foods/60d5ec49c1c1a1a1a1a1a1a1

# Update a food item
curl -X PUT http://localhost:5000/foods/60d5ec49c1c1a1a1a1a1a1a1 \
  -H "Content-Type: application/json" \
  -d '{"price":450}'

# Delete a food item
curl -X DELETE http://localhost:5000/foods/60d5ec49c1c1a1a1a1a1a1a1
```

## Technologies Used

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **Node.js** - Runtime environment
