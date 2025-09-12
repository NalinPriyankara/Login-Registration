import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Department } from '../types/types';
import { getDepartments, deleteDepartment } from '../services/authService';
import Sidebar from '../components/Sidebar';

const Departments: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [search, setSearch] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [lastPage, setLastPage] = useState<number>(1);
  const navigate = useNavigate();

  const fetchDepartments = async (page = 1) => {
    try {
      const res = await getDepartments(page, 3);
      setDepartments(res.data.data);
      setCurrentPage(res.data.current_page);
      setLastPage(res.data.last_page);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this department?')) return;
    try {
      await deleteDepartment(id);
      fetchDepartments(currentPage);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredDepartments = departments.filter((dept) =>
    dept.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm px-8 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Departments</h1>
          <button
            onClick={() => navigate('/departments/add')}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded w-45"
          >
            + Add Department
          </button>
        </header>

        <main className="flex-1 p-6">
          <div className="mb-4 flex justify-start max-w-5xl mx-auto">
            <input
              type="text"
              placeholder="Search by department name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-600 rounded px-4 py-2 w-80 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <table className="w-full border-collapse border border-gray-300 mx-auto max-w-5xl">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">ID</th>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDepartments.map((dept) => (
                <tr key={dept.id} className="hover:bg-gray-100 border">
                  <td className="p-2 border">{dept.id}</td>
                  <td className="p-2 border">{dept.name}</td>
                  <td className="p-2 flex gap-2 justify-center">
                    <button
                      onClick={() => navigate(`/departments/edit/${dept.id}`)}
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
              {filteredDepartments.length === 0 && (
                <tr>
                  <td colSpan={3} className="text-center p-4 text-gray-500">
                    No departments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="flex justify-center items-center gap-3 mt-4">
            <button
              disabled={currentPage === 1}
              onClick={() => fetchDepartments(currentPage - 1)}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span className="px-3">
              Page {currentPage} of {lastPage}
            </span>
            <button
              disabled={currentPage === lastPage}
              onClick={() => fetchDepartments(currentPage + 1)}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Departments;
