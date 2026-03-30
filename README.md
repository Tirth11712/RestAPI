# REST API - User Management

A simple REST API built with Node.js, Express, and MongoDB for managing user data with full CRUD operations.

## Features

- **Create Users** - Add new users with firstname, lastname, email, and phone
- **Read Users** - Retrieve all users or a specific user by ID
- **Update Users** - Modify user information
- **Delete Users** - Remove users from the database
- **Error Handling** - Comprehensive error handling with meaningful error messages
- **MongoDB Integration** - Uses Mongoose for database operations

## Prerequisites

- Node.js (v12 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Clone or navigate to the project directory:
```bash
cd restapi
```

2. Install dependencies:
```bash
npm install
```

## Environment Setup

Create a `.env` file in the root directory with the following variables:

```env
MONGO_URL=mongodb://localhost:27017/yourdbname
PORT=5000
```

**Note:** Update `MONGO_URL` with your MongoDB connection string (local or MongoDB Atlas)

## Running the Server

Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm install -g nodemon
nodemon server.js
```

The server will start on `http://localhost:5000` (or the port specified in `.env`)

## API Endpoints

### Get All Users
```
GET /items
```
**Response:** Array of all users

### Get User by ID
```
GET /items/:id
```
**Parameters:** 
- `id` (string) - MongoDB user ID

**Response:** Single user object

### Create User
```
POST /items
```
**Body:**
```json
{
  "firstname": "John",
  "lastname": "Doe",
  "email": "john@example.com",
  "phone": 1234567890
}
```
**Required Fields:** firstname, lastname, email, phone

### Update User
```
PUT /items/:id
```
**Parameters:** 
- `id` (string) - MongoDB user ID

**Body:**
```json
{
  "firstname": "Jane",
  "lastname": "Smith",
  "email": "jane@example.com",
  "phone": 9876543210
}
```

### Delete User
```
DELETE /items/:id
```
**Parameters:** 
- `id` (string) - MongoDB user ID

## Example Usage with cURL

**Create a user:**
```bash
curl -X POST http://localhost:5000/items \
  -H "Content-Type: application/json" \
  -d '{
    "firstname": "John",
    "lastname": "Doe",
    "email": "john@example.com",
    "phone": 1234567890
  }'
```

**Get all users:**
```bash
curl http://localhost:5000/items
```

**Get a specific user:**
```bash
curl http://localhost:5000/items/USER_ID
```

**Update a user:**
```bash
curl -X PUT http://localhost:5000/items/USER_ID \
  -H "Content-Type: application/json" \
  -d '{
    "firstname": "Jane",
    "lastname": "Smith",
    "email": "jane@example.com",
    "phone": 9876543210
  }'
```

**Delete a user:**
```bash
curl -X DELETE http://localhost:5000/items/USER_ID
```

## Project Structure

```
restapi/
├── server.js           # Main server file with all API routes
├── models/
│   └── item.js         # MongoDB schema for user items
├── package.json        # Project dependencies
├── .env                # Environment variables (create this)
└── README.md           # This file
```

## User Schema

```javascript
{
  firstname: String (required),
  lastname: String (required),
  email: String (required, unique),
  phone: Number (required, unique)
}
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request (missing fields, empty body)
- `404` - Not Found (user doesn't exist)
- `500` - Server Error

## Dependencies

- **express** (^4.18.2) - Web framework
- **mongoose** (^9.3.1) - MongoDB ODM
- **dotenv** (^16.0.3) - Environment variable management
- **body-parser** (^1.20.2) - Request body parsing
- **cors** (^2.8.6) - Cross-origin resource sharing

## Future Enhancements

- [ ] Add authentication and authorization
- [ ] Implement pagination for GET /items
- [ ] Add input validation with joi or express-validator
- [ ] Add logging system
- [ ] Add unit tests
- [ ] Add API documentation with Swagger/OpenAPI

## License

ISC
