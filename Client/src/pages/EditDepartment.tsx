import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Department } from '../types/types';
import { getDepartments, updateDepartment } from '../services/authService';
import Sidebar from '../components/Sidebar';

const EditDepartment: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [name, setName] = useState('');
  const [errors, setErrors] = useState<string[]>([]);

  const fetchDepartment = async () => {
    try {
      const res = await getDepartments();
      const dept = res.data.find((d) => d.id === Number(id));
      if (dept) setName(dept.name);
      else setErrors(['Department not found']);
    } catch (err) {
      console.error(err);
      setErrors(['Failed to fetch department']);
    }
  };

  useEffect(() => {
    fetchDepartment();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    if (!name.trim()) {
      setErrors(['Department name is required']);
      return;
    }

    try {
      await updateDepartment(Number(id), { name });
      navigate('/departments');
    } catch (err: any) {
      console.error(err);
      setErrors(err.response?.data?.errors || ['Something went wrong']);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm px-8 py-5">
          <h1 className="text-3xl font-bold text-gray-800">Edit Department</h1>
        </header>

        <button
          onClick={() => navigate('/departments')}
          className="m-10 w-20 py-2 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          Back
        </button>

        <main className="flex justify-center border rounded-lg p-10 max-w-2xl mx-auto">
          {errors.length > 0 && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {errors.map((error, idx) => <li key={idx}>{error}</li>)}
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-lg">
            <h2 className="font-semibold text-2xl mx-auto col-span-2">Edit Department</h2>

            <input
              type="text"
              placeholder="Department Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border px-3 py-2 rounded w-60"
            />

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded col-span-2"
            >
              Update Department
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default EditDepartment;
