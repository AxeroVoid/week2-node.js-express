const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies.
app.use(express.json());

// Custom middleware: log each incoming request.
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Serve the static website from the public folder.
app.use(express.static(path.join(__dirname, "public")));

// GET / - API welcome message (also displayed on the static home page).
app.get("/api", (req, res) => {
  res.status(200).send("My Week 2 API");
});

// POST /user - accept a name and email.
app.post("/user", (req, res) => {
  const { name, email } = req.body || {};

  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" || !email.trim()
  ) {
    return res.status(400).json({
      error: "Both name and email are required."
    });
  }

  return res.status(201).json({
    message: `Hello, ${name.trim()}!`,
    user: {
      name: name.trim(),
      email: email.trim()
    }
  });
});

// GET /user/:id - return a profile message for the supplied ID.
app.get("/user/:id", (req, res) => {
  res.status(200).json({
    message: `User ${req.params.id} profile`
  });
});

// Handle invalid JSON sent by a client.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Invalid JSON. Please send a valid JSON request body."
    });
  }

  return next(err);
});

// General error handler.
app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(500).json({
    error: "Something went wrong on the server."
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
