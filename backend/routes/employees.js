const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employee ORDER BY emp_id");
    res.json(rows);
  } catch (err) {
    res.status(500).send("Error fetching employees");
  }
});

router.post("/", async (req, res) => {
  const { emp_id, name, dept_id, phone, join_date } = req.body;
  try {
    await db.query(
      "INSERT INTO employee (emp_id, name, dept_id, phone, join_date) VALUES (?, ?, ?, ?, ?)",
      [emp_id, name, dept_id, phone, join_date]
    );
    res.json({ message: "Employee added" });
  } catch (err) {
    res.status(500).send("Error inserting employee");
  }
});

router.delete("/:id", async (req, res) => {
  const empId = req.params.id;
  try {
    // Delete from related tables first
    await db.query("DELETE FROM salary WHERE emp_id = ?", [empId]);
    await db.query("DELETE FROM deductions WHERE emp_id = ?", [empId]);
    await db.query("DELETE FROM employee WHERE emp_id = ?", [empId]);
    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).send("Error deleting employee");
  }
});

module.exports = router;
