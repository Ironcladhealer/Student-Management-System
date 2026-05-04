const express = require('express');
const router = express.Router();
const { client } = require('../db/database');

// GET all students
router.get('/', async (req, res) => {
  try {
    const rs = await client.execute("SELECT * FROM students");
    res.json(rs.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST a new student
router.post('/', async (req, res) => {
  const { name, email, age, course } = req.body;
  try {
    await client.execute({
      sql: "INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)",
      args: [name, email, age, course],
    });
    res.status(201).json({ success: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE a student
router.delete('/:id', async (req, res) => {
  try {
    await client.execute({
      sql: "DELETE FROM students WHERE id = ?",
      args: [req.params.id],
    });
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;