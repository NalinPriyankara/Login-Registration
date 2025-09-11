import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { getDepartments, createDepartment, updateDepartment, deleteDepartment } from "../services/authService";
import type { Department } from "../types/types";

const Departments: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const fetchDepartments = async () => {
    try {
      const res = await getDepartments();
      setDepartments(Array.isArray(res.data) ? res.data : []);
    } catch (err: any) {
      console.error(err);
      setDepartments([]);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    try {
      if (editingId) {
        await updateDepartment(editingId, { name });
      } else {
        await createDepartment({ name });
      }
      setName("");
      setEditingId(null);
      fetchDepartments();
    } catch (err: any) {
      console.error(err);
      setErrors(err.response?.data?.errors || ["Something went wrong"]);
    }
  };

  const handleEdit = (dept: Department) => {
    setName(dept.name);
    setEditingId(dept.id);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this department?")) return;
    try {
      await deleteDepartment(id);
      fetchDepartments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
        <Sidebar />

        <div className="flex-1 flex flex-col">
            <header className="bg-white shadow-sm px-8 py-5 flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gray-800">Departments</h1>
            </header>
            
            <main className="flex-1 p-6 ">
              <div className="max-w-5xl mx-auto">

                {errors.length > 0 && (
                  <div className="mb-4 p-3 bg-red-100 border border-red-400">
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                      {errors.map((error, idx) => (
                          <li key={idx}>{error}</li>
                      ))}
                      </ul>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mb-6 flex gap-5">
                  <input
                      type="text"
                      placeholder="Department Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="border px-3 py-2 rounded w-full"
                  />
                  <button
                      type="submit"
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                  >
                      {editingId ? "Update" : "Add"}
                  </button>
                </form>

                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                      <tr className="bg-gray-200">
                      <th className="p-2 border">ID</th>
                      <th className="p-2 border">Name</th>
                      <th className="p-2 border">Actions</th>
                      </tr>
                  </thead>
                  <tbody>
                      {departments.map((dept) => (
                      <tr className="border" key={dept.id}>
                          <td className="p-2 border">{dept.id}</td>
                          <td className="p-2 border">{dept.name}</td>
                          <td className="p-2 flex gap-2 items-center justify-center">
                            <button
                                onClick={() => handleEdit(dept)}
                                className="w-18 bg-yellow-600 hover:bg-yellow-700 text-white px-2 py-1 rounded"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(dept.id)}
                                className="w-18 bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded"
                            >
                                Delete
                            </button>
                          </td>
                      </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </main>
        </div>
    </div>
  );
};

export default Departments;
