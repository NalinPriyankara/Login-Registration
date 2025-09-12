import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Employee, Department, Project } from '../types/types';
import { createEmployee, getDepartments, getProjects } from '../services/authService';
import Sidebar from '../components/Sidebar';

const AddEmployee: React.FC = () => {
    const navigate = useNavigate();
    const [departments, setDepartments] = useState<Department[]>([]);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [departmentId, setDepartmentId] = useState<number>(0);
    const [errors, setErrors] = useState<string[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [projectId, setProjectId] = useState<number>(0);

    const fetchDepartments = async () => {
        try {
            const res = await getDepartments(1, 100);
            setDepartments(res.data.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchProjects = async () => {
        try {
            // Fetch all projects by paginating through all pages
            let allProjects: Project[] = [];
            let currentPage = 1;
            let lastPage = 1;
            
            do {
                const res = await getProjects(currentPage, 100); // Use a large per_page value
                allProjects = [...allProjects, ...res.data.data];
                lastPage = res.data.last_page;
                currentPage++;
            } while (currentPage <= lastPage);
            
            setProjects(allProjects);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchDepartments();
        fetchProjects();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors([]);

        if (!firstName || !lastName || !email || departmentId === 0) {
            setErrors(['All fields are required']);
            return;
        }

        try {
            const employee: Employee = {
                first_name: firstName,
                last_name: lastName,
                email,
                department_id: departmentId,
                project_id: projectId === 0 ? undefined : projectId
            };
            await createEmployee(employee);
            navigate('/employees');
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
                    <h1 className="text-3xl font-bold text-gray-800">Add Employee</h1>
                </header>

                <button
                    onClick={() => navigate('/employees')}
                    className='m-10 w-20 py-2 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700'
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

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg">
                        <h2 className='font-semibold text-2xl mx-auto col-span-2'>Employee Add Form</h2>
                        <input
                            type="text"
                            placeholder="First Name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="border px-3 py-2 rounded"
                        />
                        <input
                            type="text"
                            placeholder="Last Name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="border px-3 py-2 rounded"
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="border px-3 py-2 rounded col-span-2"
                        />
                        <select
                            value={departmentId}
                            onChange={(e) => setDepartmentId(Number(e.target.value))}
                            className="border px-3 py-2 rounded col-span-2"
                        >
                            <option value={0}>Select Department</option>
                            {departments.map((d) => (
                                <option key={d.id} value={d.id}>
                                    {d.name}
                                </option>
                            ))}
                        </select>
                        <select
                            value={projectId}
                            onChange={(e) => setProjectId(Number(e.target.value))}
                            className="border px-3 py-2 rounded col-span-2"
                        >
                            <option value={0}>Select Project</option>
                            {projects.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>

                        <button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded col-span-2"
                        >
                            Add Employee
                        </button>
                    </form>
                </main>
            </div>
        </div>
    );
};

export default AddEmployee;