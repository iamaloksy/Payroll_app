const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/:empId", async (req, res) => {
  const empId = req.params.empId;
  try {
    const [row] = await db.query("SELECT * FROM salary WHERE emp_id = ?", [empId]);
    res.json(row[0] || null);
  } catch (err) {
    res.status(500).send("Error fetching salary");
  }
});

router.post("/", async (req, res) => {
  const { emp_id, basic, allowance, pf, tax } = req.body;

  const gross = basic + allowance;
  const net = gross - (pf + tax);

  try {
    const [update] = await db.query(
      "UPDATE salary SET basic=?, allowance=?, pf=?, tax=?, gross=?, net=? WHERE emp_id=?",
      [basic, allowance, pf, tax, gross, net, emp_id]
    );

    if (update.affectedRows === 0) {
      await db.query(
        "INSERT INTO salary (emp_id, basic, allowance, pf, tax, gross, net) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [emp_id, basic, allowance, pf, tax, gross, net]
      );
    }

    res.json({ message: "Salary saved" });
  } catch (err) {
    res.status(500).send("Error saving salary");
  }
});

module.exports = router;
