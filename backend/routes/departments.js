const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM department ORDER BY dept_id");
    res.json(rows);
  } catch (err) {
    res.status(500).send("Error fetching departments");
  }
});

router.post("/", async (req, res) => {
  const { dept_id, dept_name, manager } = req.body;
  try {
    await db.query(
      "INSERT INTO department (dept_id, dept_name, manager) VALUES (?, ?, ?)",
      [dept_id, dept_name, manager]
    );
    res.json({ message: "Department added" });
  } catch (err) {
    res.status(500).send("Error inserting department");
  }
});

router.delete("/:id", async (req, res) => {
  const deptId = req.params.id;
  try {
    // Check if department is used by employees
    const [emps] = await db.query("SELECT COUNT(*) as count FROM employee WHERE dept_id = ?", [deptId]);
    if (emps[0].count > 0) {
      return res.status(400).send("Cannot delete department with existing employees");
    }
    await db.query("DELETE FROM department WHERE dept_id = ?", [deptId]);
    res.json({ message: "Department deleted" });
  } catch (err) {
    res.status(500).send("Error deleting department");
  }
});

module.exports = router;
