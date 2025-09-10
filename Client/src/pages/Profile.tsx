import React, { useState } from 'react'
import { profile } from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const Profile: React.FC = () => {
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [password, setPassword] = useState('');
    const [confirmed_Password, setConfirmed_Password] = useState('');
    const [errors, setErrors] = useState([]);
    const navigate = useNavigate();

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrors([]);

        profile({
            name: name,
            email: email,
            password: password,
            confirmed_Password: confirmed_Password
        }, user.token).then(res => {
            if (res.data.errors) {
                setErrors(res.data.errors);
            } else {
                console.log(res.data);
                localStorage.setItem("user", JSON.stringify({
                    ...user,
                    name: res.data.name,
                    email: res.data.email
                }));
            }
            navigate('/dashboard');
        })
    }

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col">
                <header className="bg-white shadow-sm px-8 py-5 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
                </header>

                <main className="flex-1 p-8">
                    <form
                        onSubmit={submit}
                        className="bg-white shadow-lg rounded-2xl p-8 max-w-lg mx-auto space-y-6"
                    >
                        <h1 className="text-2xl font-bold text-gray-700 text-center">Update Profile</h1>

                        {errors.length > 0 && (
                            <div className="mb-4 p-3 bg-red-100 border border-red-400 rounded-md">
                                <ul className="list-disc pl-5 space-y-1 text-sm text-red-600">
                                    {errors.map((error, index) => (
                                        <li key={index}>{error}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">Name</label>
                            <input
                                id="name"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
                                placeholder="Enter new password"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">Confirm Password</label>
                            <input
                                id="confirmed_password"
                                name="confirmed_password"
                                type="password"
                                value={confirmed_Password}
                                onChange={(e) => setConfirmed_Password(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
                                placeholder="Confirm password"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-600 hover:bg-green-700 rounded-lg text-white font-semibold py-2 transition"
                        >
                            Update
                        </button>
                    </form>
                </main>
            </div>
        </div>
    )
}

export default Profile
