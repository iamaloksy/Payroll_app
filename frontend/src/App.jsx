import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import Employees from "./components/Employees";
import Departments from "./components/Departments";
import Salary from "./components/Salary";
import Report from "./components/Report";

export default function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-700 text-white p-6 space-y-4">
        <h1 className="text-xl font-bold">Payroll Admin</h1>

        <button onClick={() => setPage("dashboard")} className="block w-full text-left hover:bg-blue-600 p-2 rounded">
          Dashboard
        </button>
        <button onClick={() => setPage("departments")} className="block w-full text-left hover:bg-blue-600 p-2 rounded">
          Departments
        </button>
        <button onClick={() => setPage("employees")} className="block w-full text-left hover:bg-blue-600 p-2 rounded">
          Employees
        </button>
        <button onClick={() => setPage("salary")} className="block w-full text-left hover:bg-blue-600 p-2 rounded">
          Salary
        </button>
        <button onClick={() => setPage("report")} className="block w-full text-left hover:bg-blue-600 p-2 rounded">
          Report
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {page === "dashboard" && <Dashboard />}
        {page === "departments" && <Departments />}
        {page === "employees" && <Employees />}
        {page === "salary" && <Salary />}
        {page === "report" && <Report />}
      </main>
    </div>
  );
}
