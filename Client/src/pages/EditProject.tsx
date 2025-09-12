import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import type { Project } from '../types/types';
import { getProjectById, updateProject } from '../services/authService';

const EditProject: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setIsLoading(true);
        const res = await getProjectById(Number(id));
        const proj = res.data;
        setName(proj.name);
        setDescription(proj.description || '');
      } catch (err) {
        console.error(err);
        setErrors(['Failed to load project']);
      } finally {
        setIsLoading(false);
      }
    };
    
    if (id) {
      fetchProject();
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    if (!name) {
      setErrors(['Project name is required']);
      return;
    }

    try {
      const project: Project = { name, description };
      await updateProject(Number(id), project);
      navigate('/projects');
    } catch (err: any) {
      console.error(err);
      setErrors(err.response?.data?.errors || ['Something went wrong']);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <p>Loading project...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm px-8 py-5">
          <h1 className="text-3xl font-bold text-gray-800">Edit Project</h1>
        </header>

        <button
          onClick={() => navigate('/projects')}
          className="m-10 w-28 py-2 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          Back
        </button>

        <main className="flex justify-center border rounded-lg p-12 w-2xl mx-auto">
          {errors.length > 0 && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {errors.map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <h2 className="font-semibold text-2xl mx-auto col-span-2 mb-4">Project Edit Form</h2>

            <input
              type="text"
              placeholder="Project Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border px-4 py-3 rounded col-span-2 text-md"
              required
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border px-4 py-3 rounded col-span-2 text-md h-30 resize-none"
            />

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded col-span-2 text-lg"
            >
              Update Project
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default EditProject;