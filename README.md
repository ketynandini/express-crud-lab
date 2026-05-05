# Express CRUD Lab

## Description

This project is a RESTful API built with Express.js and MongoDB using Mongoose ODM.
It implements full CRUD (Create, Read, Update, Delete) operations on a Book resource,
with separate folders for models and routes to keep the code organized.

## Implementation

The project is structured into three main files:

- **app.js** — sets up the Express server, connects to MongoDB, and mounts the routes.
- **models/Book.js** — defines the Mongoose schema and model for the Book resource.
- **routes/books.js** — handles all CRUD route logic for the /books endpoint.

## Challenges Encountered

The main challenge was a MongoParseError caused by passing useNewUrlParser and
useUnifiedTopology options to mongoose.connect(), which are no longer supported in
Mongoose 6+. The fix was to remove both options and call mongoose.connect(dbURI) directly.

## How to Run

1. Make sure MongoDB is running: `mongod`
2. Install dependencies: `npm install`
3. Start the server: `node app.js`
4. Server runs at: `http://localhost:3000`

## API Endpoints

- GET /books → Get all books
- GET /books/:id → Get a book by ID
- POST /books → Create a new book
- PUT /books/:id → Update a book
- DELETE /books/:id → Delete a book
