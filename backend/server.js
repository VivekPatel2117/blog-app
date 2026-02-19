const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

const SECRET = "supersecretkey";

// In-memory storage (NO DATABASE)
let users = [];
let blogs = [];

/* ==============================
   MIDDLEWARE
============================== */
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(403).json({ message: "Invalid token" });
  }
}

/* ==============================
   REGISTER
============================== */
app.post("/register", (req, res) => {
  const { username, password, role } = req.body;

  const userExists = users.find(u => u.username === username);
  if (userExists)
    return res.status(400).json({ message: "User already exists" });

  users.push({ username, password, role });
  res.json({ message: "Registered successfully" });
});

/* ==============================
   LOGIN
============================== */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { username: user.username, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

/* ==============================
   ADD BLOG (USER + ADMIN)
============================== */
app.post("/blogs", authMiddleware, (req, res) => {
  const { title, content } = req.body;

  const blog = {
    id: blogs.length + 1,
    title,
    content,
    author: req.user.username
  };

  blogs.push(blog);
  res.json(blog);
});

/* ==============================
   GET BLOGS
============================== */
app.get("/blogs", (req, res) => {
  res.json(blogs);
});

/* ==============================
   DELETE BLOG (ADMIN ONLY)
============================== */
app.delete("/blogs/:id", authMiddleware, (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Admin only" });

  blogs = blogs.filter(b => b.id !== parseInt(req.params.id));
  res.json({ message: "Deleted" });
});

/* ==============================
   EDIT BLOG (ADMIN ONLY)
============================== */
app.put("/blogs/:id", authMiddleware, (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Admin only" });

  const blog = blogs.find(b => b.id === parseInt(req.params.id));
  if (!blog) return res.status(404).json({ message: "Not found" });

  blog.title = req.body.title;
  blog.content = req.body.content;

  res.json(blog);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
