
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://mongo:27017/blogdb";

const Blog = mongoose.model("Blog", {
  title: String,
  content: String
});

// Health endpoint
app.get("/health", (req, res) => {
  if (mongoose.connection.readyState === 1) {
    return res.status(200).json({
      status: "healthy",
      database: "connected"
    });
  }

  res.status(503).json({
    status: "unhealthy",
    database: "disconnected"
  });
});

app.get("/api/blogs", async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch blogs" });
  }
});

app.post("/api/blogs", async (req, res) => {
  try {
    const blog = new Blog(req.body);
    await blog.save();
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: "Unable to save blog" });
  }
});

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);

    app.listen(5000, "0.0.0.0", () => {
      console.log("Backend running on port 5000");
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
}

startServer();
