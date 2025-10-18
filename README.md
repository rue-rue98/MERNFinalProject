# Simple Note-Taking App | MERN Final Project

A Basic CRUD (Create, Read, Update, Delete) Application Built w/ Node.js, Express & MongoDB For Learning The MERN Stack Fundamentals.

## Features

- **Create Note** – Add A New Note w/ A Title & Content
- **View Notes** – Retrieve All Saved Notes From MongoDB
- **Update Note** – Edit Existing Notes
- **Delete Note** – Remove Notes From The Database

## Technologies Used

- **Node.js** - JavaScript Runtime
- **Express.js** - Web Framework
- **MongoDB** - Database w/ Mongoose
- **CORS** - Cross-Origin Resource Sharing

## How To Run

1. Install Dependencies:
   ```bash
   npm install
   ```

2. Make Sure MongoDB Is Running On Your System

3. Start The Server:
   ```bash
   npm start
   ```

4. Server Will Run On `http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Welcome Message |
| GET | `/api/notes` | Get All Notes |
| POST | `/api/notes` | Create A New Note |
| PUT | `/api/notes/:id` | Update A Note |
| DELETE | `/api/notes/:id` | Delete A Note |

## Example Usage

### Create A Note (POST)
Send A POST Request To `/api/notes` w/ JSON Body:
```json
{
  "title": "My First Note",
  "content": "This Is The Content Of My Note"
}
```

### Response
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "My First Note",
  "content": "This Is The Content Of My Note",
  "createdAt": "2025-10-17T21:30:00.000Z",
  "updatedAt": "2025-10-17T21:30:00.000Z"
}
```

### Get All Notes (GET)
Send A GET Request To `/api/notes`

### Update A Note (PUT)
Send A PUT Request To `/api/notes/:id` w/ JSON Body:
```json
{
  "title": "Updated Title",
  "content": "Updated content"
}
```

### Delete A Note (DELETE)
Send A DELETE Request To `/api/notes/:id`

## Project Structure

```
note-app/
├── models/
│   └── Note.js          # MongoDB Schema For Notes
├── node_modules/        # Dependencies
├── package.json         # Project Configuration & Dependencies
├── package-lock.json    # Dependency Lock File
├── server.js           # Main Server File w/ All Routes
├── test-endpoints.js   # API Testing Script
└── README.md           # This Documentation File
```

## Code Overview

### Note Model (models/Note.js)
Defines The MongoDB Schema For Notes w/ Title, Content & Automatic Timestamps.

### Server (server.js)
- Express Server Setup
- MongoDB Connection w/ Mongoose
- CRUD API Routes For Notes
- Error Handling & Validation

### Main Dependencies
- `express`: Web Framework For Node.js
- `mongoose`: MongoDB Object Modeling For Node.js
- `cors`: Enable Cross-Origin Resource Sharing

## Testing

The Project Includes A Test Script (`test-endpoints.js`) That:
1. Creates A Sample Note
2. Retrieves All Notes
3. Demonstrates API Functionality

Run Tests With:
```bash
node test-endpoints.js
```

## Learning Objectives

This Project Demonstrates:
- RESTful API Design Principles
- Express.js Server Configuration
- MongoDB Integration w/ Mongoose ODM
- Full CRUD Operations Implementation
- JSON API Request/Response Handling
- Error Handling & HTTP Status Codes
- Asynchronous JavaScript w/ Async/Await

## API Status Codes

- `200 OK` - Successful GET, PUT Requests
- `201 Created` - Successful POST Request
- `400 Bad Request` - Missing Required Fields
- `404 Not Found` - Note Not Found
- `500 Internal Server Error` - Server/Database Errors

## What I Learned

- How To Set Up A Node.js/Express Server
- MongoDB Database Integration
- RESTful API Design Patterns
- CRUD Operations w/ A NoSQL Database
- Error Handling In Express Applications
- Testing API Endpoints

---
*Built As Part Of MERN Stack Learning Assignment - October 2025*