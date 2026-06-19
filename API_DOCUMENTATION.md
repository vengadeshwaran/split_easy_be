# API Documentation - Simple Node App

## Base URL
`http://localhost:5000/api/items`

## Endpoints

### 1. Create Item
- **URL**: `/`
- **Method**: `POST`
- **Body**: `{ id, name, colour, status }`
- **Response**: `{ message, data, status: true }`

### 2. Get All Items
- **URL**: `/`
- **Method**: `GET`
- **Response**: `{ message, data: [], status: true }`

### 3. Get Item by ID
- **URL**: `/:id`
- **Method**: `GET`
- **Response**: `{ message, data, status: true }`

### 4. Update Item
- **URL**: `/:id`
- **Method**: `PUT`
- **Body**: `{ name?, colour?, status? }`
- **Response**: `{ message, data, status: true }`

### 5. Delete Item
- **URL**: `/:id`
- **Method**: `DELETE`
- **Response**: `{ message, status: true }`
