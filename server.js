
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/auth");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Connect authentication routes
app.use("/api/auth", authRoutes);

// Start server after connecting to MongoDB
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });

    } catch (error) {
        console.log("Connection Error:", error.message);
    }
}


startServer();
