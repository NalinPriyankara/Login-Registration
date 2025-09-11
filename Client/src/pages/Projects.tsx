import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import type { Project } from '../types/types';
import { getProjects, deleteProject } from '../services/authService';

const Projects: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);

  const fetchProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data);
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
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm px-8 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Projects</h1>
          <button
            onClick={() => navigate('/projects/add')}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded w-40"
          >
            + Add Project
          </button>
        </header>

        <main className="flex-1 p-6">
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
              {projects.map((proj) => (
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
            </tbody>
          </table>
        </main>
      </div>
    </div>
  );
};

export default Projects;
