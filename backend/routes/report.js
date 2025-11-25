const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT e.emp_id, e.name, d.dept_name,
             COALESCE(s.gross, 0) AS gross,
             COALESCE(s.net, 0) AS net
      FROM employee e
      JOIN department d ON e.dept_id = d.dept_id
      LEFT JOIN salary s ON e.emp_id = s.emp_id
      ORDER BY e.emp_id
    `);

    res.json(rows);
  } catch (err) {
    res.status(500).send("Error fetching report");
  }
});

module.exports = router;
