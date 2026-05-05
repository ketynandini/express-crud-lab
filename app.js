const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const bookRoutes = require("./routes/book"); // Import the book routes

const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// MongoDB connection string. Replace with your actual connection string.
const dbURI = "mongodb://127.0.0.1:27017/express-crud-db"; // Replace with your actual MongoDB connection string";

mongoose
  .connect(dbURI, {
    /* useNewUrlParser: true,
    useUnifiedTopology: true, */
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/book", bookRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
