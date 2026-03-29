const express = require("express");
const router = express.Router();
const db = require("../db");

// CREATE
router.post("/add", (req, res) => {
  const { name, email, age } = req.body;
  db.query(
    "INSERT INTO users (name,email,age) VALUES (?,?,?)",
    [name, email, age],
    (err, result) => {
      if (err) return res.send(err);
      res.send("User Added");
    }
  );
});

// READ (with pagination)
router.get("/", (req, res) => {
  const page = req.query.page || 1;
  const limit = 5;
  const offset = (page - 1) * limit;

  db.query(
    "SELECT * FROM users LIMIT ? OFFSET ?",
    [limit, offset],
    (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    }
  );
});

// UPDATE
router.put("/update/:id", (req, res) => {
  const { name, email, age } = req.body;
  const id = req.params.id;

  db.query(
    "UPDATE users SET name=?, email=?, age=? WHERE id=?",
    [name, email, age, id],
    (err) => {
      if (err) return res.send(err);
      res.send("User Updated");
    }
  );
});

// DELETE
router.delete("/delete/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM users WHERE id=?", [id], (err) => {
    if (err) return res.send(err);
    res.send("User Deleted");
  });
});

module.exports = router;