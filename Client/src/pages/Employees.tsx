import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Employee, Department, Project } from '../types/types';
import { getEmployees, getDepartments, getProjects, deleteEmployee } from '../services/authService';
import Sidebar from '../components/Sidebar';

const Employees: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [lastPage, setLastPage] = useState<number>(1);
  const [allDepartments, setAllDepartments] = useState<Department[]>([]); // For storing all departments

  const navigate = useNavigate();

  const fetchEmployees = async (page: number = 1) => {
    try {
      const res = await getEmployees(page);
      setEmployees(res.data.data);
      setCurrentPage(res.data.current_page);
      setLastPage(res.data.last_page);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAllDepartments = async () => {
    try {
      let allDepts: Department[] = [];
      let currentPage = 1;
      let lastPage = 1;
      
      // Fetch all departments by paginating through all pages
      do {
        const res = await getDepartments(currentPage, 100); // Use a large per_page value
        allDepts = [...allDepts, ...res.data.data];
        lastPage = res.data.last_page;
        currentPage++;
      } while (currentPage <= lastPage);
      
      setAllDepartments(allDepts);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees(1);
    fetchAllDepartments(); // Use the new function that gets all departments
    fetchProjects();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    try {
      await deleteEmployee(id);
      fetchEmployees(currentPage);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredEmployees = employees.filter((emp) =>
    `${emp.first_name} ${emp.last_name}`.toLowerCase().includes(search.toLowerCase()) ||
    emp.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm px-8 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Employees</h1>
          <button
            onClick={() => navigate('/employees/add')}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded w-45 cursor-pointer"
          >
            + Add Employee
          </button>
        </header>

        <main className="flex-1 p-6">
          <div className="mb-4 flex justify-start max-w-5xl mx-auto">
            <input
              type="text"
              placeholder="Search by name or email..."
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
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Department</th>
                <th className="p-2 border">Project</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-100 border">
                  <td className="p-2 border">{emp.id}</td>
                  <td className="p-2 border">{emp.first_name} {emp.last_name}</td>
                  <td className="p-2 border">{emp.email}</td>
                  <td className="p-2 border">{allDepartments.find((d) => d.id === emp.department_id)?.name || '-'}</td>
                  <td className="p-2 border">{emp.project?.name || '-'}</td>
                  <td className="p-2 flex gap-2 justify-center">
                    <button
                      onClick={() => navigate(`/employees/edit/${emp.id}`)}
                      className="w-18 bg-yellow-600 hover:bg-yellow-700 text-white px-2 py-1 rounded cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(emp.id!)}
                      className="w-18 bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center p-4 text-gray-500">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="flex justify-center mt-4 gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => fetchEmployees(currentPage - 1)}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 cursor-pointer"
            >
              Prev
            </button>

            <span className="px-3 py-1">
              Page {currentPage} of {lastPage}
            </span>

            <button
              disabled={currentPage === lastPage}
              onClick={() => fetchEmployees(currentPage + 1)}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 cursor-pointer"
            >
              Next
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Employees;