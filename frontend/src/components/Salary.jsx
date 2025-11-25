import React, { useEffect, useState } from "react";
import API from "../api";

export default function Salary() {
  const [emps, setEmps] = useState([]);
  const [form, setForm] = useState({
    emp_id: "",
    basic: "",
    allowance: "",
    pf: "",
    tax: "",
  });

  useEffect(() => {
    API.get("/employees").then((res) => setEmps(res.data));
  }, []);

  async function save() {
    await API.post("/salary", {
      emp_id: Number(form.emp_id),
      basic: Number(form.basic),
      allowance: Number(form.allowance),
      pf: Number(form.pf),
      tax: Number(form.tax),
    });

    alert("Salary Saved!");
  }

  return (
    <div>
      <h2 className="text-2xl mb-4 font-semibold">Salary Management</h2>

      <div className="bg-white p-4 rounded shadow">
        <div className="grid grid-cols-6 gap-2">
          <select
            value={form.emp_id}
            onChange={(e) => setForm({ ...form, emp_id: e.target.value })}
            className="border p-2 rounded"
          >
            <option value="">Employee</option>
            {emps.map((e) => (
              <option key={e.emp_id} value={e.emp_id}>
                {e.name}
              </option>
            ))}
          </select>

          <input
            placeholder="Basic"
            className="border p-2 rounded"
            value={form.basic}
            onChange={(e) => setForm({ ...form, basic: e.target.value })}
          />

          <input
            placeholder="Allowance"
            className="border p-2 rounded"
            value={form.allowance}
            onChange={(e) => setForm({ ...form, allowance: e.target.value })}
          />

          <input
            placeholder="PF"
            className="border p-2 rounded"
            value={form.pf}
            onChange={(e) => setForm({ ...form, pf: e.target.value })}
          />

          <input
            placeholder="Tax"
            className="border p-2 rounded"
            value={form.tax}
            onChange={(e) => setForm({ ...form, tax: e.target.value })}
          />

          <button
            onClick={save}
            className="bg-green-600 text-white rounded px-3"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
