import React, { useEffect, useState } from "react";
import API from "../api";

export default function Departments() {
  const [depts, setDepts] = useState([]);

  const [form, setForm] = useState({
    dept_id: "",
    dept_name: "",
    manager: "",
  });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const d = await API.get("/departments");
    setDepts(d.data);
  }

  async function submit() {
    await API.post("/departments", {
      dept_id: Number(form.dept_id),
      dept_name: form.dept_name,
      manager: form.manager,
    });

    setForm({ dept_id: "", dept_name: "", manager: "" });
    load();
  }

  async function deleteDept(deptId) {
    const confirmDelete = window.confirm("Are you sure you want to delete this department?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/departments/${deptId}`);
      load();
    } catch (err) {
      alert(err.response?.data || "Error deleting department");
    }
  }

  return (
    <div>
      <h2 className="text-2xl mb-4 font-semibold">Departments</h2>

      <div className="bg-white p-4 shadow rounded mb-4">
        <div className="grid grid-cols-3 gap-2">
          <input
            placeholder="ID"
            value={form.dept_id}
            onChange={(e) => setForm({ ...form, dept_id: e.target.value })}
            className="border p-2 rounded"
          />

          <input
            placeholder="Department Name"
            value={form.dept_name}
            onChange={(e) => setForm({ ...form, dept_name: e.target.value })}
            className="border p-2 rounded"
          />

          <input
            placeholder="Manager"
            value={form.manager}
            onChange={(e) => setForm({ ...form, manager: e.target.value })}
            className="border p-2 rounded"
          />
        </div>

        <button
          onClick={submit}
          className="bg-blue-600 text-white px-4 py-2 mt-2 rounded"
        >
          Add Department
        </button>
      </div>

      <div className="bg-white shadow p-4 rounded">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th>ID</th>
              <th>Name</th>
              <th>Manager</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {depts.map((d) => (
              <tr key={d.dept_id} className="border-b">
                <td>{d.dept_id}</td>
                <td>{d.dept_name}</td>
                <td>{d.manager}</td>
                <td>
                  <button
                    onClick={() => deleteDept(d.dept_id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
