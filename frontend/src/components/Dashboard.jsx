import React, { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalEmp: 0,
    totalDept: 0,
    lastPayroll: "-",
  });

  useEffect(() => {
    async function load() {
      const emp = await API.get("/employees");
      const dept = await API.get("/departments");
      const report = await API.get("/report");

      setStats({
        totalEmp: emp.data.length,
        totalDept: dept.data.length,
        lastPayroll: report.data.length ? new Date().toLocaleDateString() : "-",
      });
    }
    load();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white shadow p-4 rounded">
          <p>Total Employees</p>
          <h3 className="text-xl font-bold">{stats.totalEmp}</h3>
        </div>

        <div className="bg-white shadow p-4 rounded">
          <p>Departments</p>
          <h3 className="text-xl font-bold">{stats.totalDept}</h3>
        </div>

        <div className="bg-white shadow p-4 rounded">
          <p>Last Payroll</p>
          <h3 className="text-xl font-bold">{stats.lastPayroll}</h3>
        </div>
      </div>
    </div>
  );
}
