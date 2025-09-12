import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import type { Project, PaginatedProjects } from '../types/types';
import { getProjects, deleteProject } from '../services/authService';

const Projects: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [lastPage, setLastPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [perPage] = useState<number>(2);

  const fetchProjects = async (page: number = 1) => {
    try {
      const res = await getProjects(page, perPage);
      setProjects(res.data.data);
      setCurrentPage(res.data.current_page);
      setLastPage(res.data.last_page);
      setTotal(res.data.total);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await deleteProject(id);
      if (projects.length === 1 && currentPage > 1) {
        fetchProjects(currentPage - 1);
      } else {
        fetchProjects(currentPage);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProjects = projects.filter((proj) =>
    `${proj.name}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm px-8 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Projects</h1>
          <button
            onClick={() => navigate('/projects/add')}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded w-45"
          >
            + Add Project
          </button>
        </header>

        <main className="flex-1 p-6">

          <div className="mb-4 flex justify-between items-center max-w-5xl mx-auto">
            <input
              type="text"
              placeholder="Search by project name..."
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
                <th className="p-2 border">Description</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((proj) => (
                <tr key={proj.id} className="hover:bg-gray-100 border">
                  <td className="p-2 border">{proj.id}</td>
                  <td className="p-2 border">{proj.name}</td>
                  <td className="p-2 border">{proj.description || '-'}</td>
                  <td className="p-2 flex gap-2  justify-center">
                    <button
                      onClick={() => navigate(`/projects/edit/${proj.id}`)}
                      className="w-18 bg-yellow-600 hover:bg-yellow-700 text-white px-2 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(proj.id!)}
                      className="w-18 bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProjects.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center p-4 text-gray-500">
                    {search ? 'No projects match your search' : 'No projects found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="flex justify-center mt-4 gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => fetchProjects(currentPage - 1)}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 cursor-pointer"
            >
              Prev
            </button>

            <span className="px-3 py-1">
              Page {currentPage} of {lastPage}
            </span>

            <button
              disabled={currentPage === lastPage}
              onClick={() => fetchProjects(currentPage + 1)}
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

export default Projects;