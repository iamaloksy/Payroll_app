import React, { useEffect, useState } from "react";
import API from "../api";

export default function Report() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    API.get("/report").then((res) => setRows(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl mb-4 font-semibold">Payroll Report</h2>

      <div className="bg-white p-4 rounded shadow">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th>ID</th>
              <th>Name</th>
              <th>Dept</th>
              <th>Gross</th>
              <th>Net</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => (
              <tr key={r.emp_id} className="border-b">
                <td>{r.emp_id}</td>
                <td>{r.name}</td>
                <td>{r.dept_name}</td>
                <td>{r.gross}</td>
                <td>{r.net}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
