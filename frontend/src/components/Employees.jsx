import React, { useEffect, useState } from "react";
import API from "../api";

export default function Employees() {
  const [emps, setEmps] = useState([]);
  const [depts, setDepts] = useState([]);

  const [form, setForm] = useState({
    emp_id: "",
    name: "",
    dept_id: "",
    phone: "",
    join_date: "",
  });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const e = await API.get("/employees");
    const d = await API.get("/departments");
    setEmps(e.data);
    setDepts(d.data);
  }

  async function submit() {
    await API.post("/employees", {
      emp_id: Number(form.emp_id),
      name: form.name,
      dept_id: Number(form.dept_id),
      phone: form.phone,
      join_date: form.join_date,
    });

    setForm({ emp_id: "", name: "", dept_id: "", phone: "", join_date: "" });
    load();
  }

  async function deleteEmp(empId) {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await API.delete(`/employees/${empId}`);
      load();
    }
  }

  return (
    <div>
      <h2 className="text-2xl mb-4 font-semibold">Employees</h2>

      <div className="bg-white p-4 shadow rounded mb-4">
        <div className="grid grid-cols-5 gap-2">
          <input
            placeholder="ID"
            value={form.emp_id}
            onChange={(e) => setForm({ ...form, emp_id: e.target.value })}
            className="border p-2 rounded"
          />

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border p-2 rounded"
          />

          <select
            value={form.dept_id}
            onChange={(e) => setForm({ ...form, dept_id: e.target.value })}
            className="border p-2 rounded"
          >
            <option value="">Select Dept</option>
            {depts.map((d) => (
              <option key={d.dept_id} value={d.dept_id}>
                {d.dept_name}
              </option>
            ))}
          </select>

          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="border p-2 rounded"
          />

          <input
            placeholder="Join Date"
            type="date"
            value={form.join_date}
            onChange={(e) => setForm({ ...form, join_date: e.target.value })}
            className="border p-2 rounded"
          />
        </div>

        <button
          onClick={submit}
          className="bg-blue-600 text-white px-4 py-2 mt-2 rounded"
        >
          Add Employee
        </button>
      </div>

      <div className="bg-white shadow p-4 rounded">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th>ID</th>
              <th>Name</th>
              <th>Dept</th>
              <th>Phone</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {emps.map((e) => {
              const dept = depts.find((d) => d.dept_id === e.dept_id);
              return (
                <tr key={e.emp_id} className="border-b">
                  <td>{e.emp_id}</td>
                  <td>{e.name}</td>
                  <td>{dept ? dept.dept_name : e.dept_id}</td>
                  <td>{e.phone}</td>
                  <td>{e.join_date}</td>
                  <td>
                    <button
                      onClick={() => deleteEmp(e.emp_id)}
                      className="bg-red-600 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
