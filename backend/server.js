const express = require("express");
const cors = require("cors");
require("dotenv").config();

const deptRoutes = require("./routes/departments");
const empRoutes = require("./routes/employees");
const salRoutes = require("./routes/salary");
const repRoutes = require("./routes/report");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/departments", deptRoutes);
app.use("/api/employees", empRoutes);
app.use("/api/salary", salRoutes);
app.use("/api/report", repRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
