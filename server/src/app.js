const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const messageRoutes = require("./routes/messageRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB Connection
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.send("WhatsApp Backend Running 💬");
});

// Message Routes
app.use("/api/messages", messageRoutes);

module.exports = app;
const User = require("./models/User");

app.get("/create-test-users", async (req, res) => {
  try {
    const user1 = await User.create({
      name: "User One",
      email: "user1@test.com",
      password: "123456"
    });

    const user2 = await User.create({
      name: "User Two",
      email: "user2@test.com",
      password: "123456"
    });

    res.json({ user1, user2 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);
