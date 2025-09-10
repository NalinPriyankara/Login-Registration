import React, { useState } from 'react'
import { login } from '../services/authService';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<string[]>([]);
    const navigate = useNavigate();

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrors([]);

        login({
            email: email,
            password: password,
        }).then(res => {
            if (res.data.errors) {
                setErrors(res.data.errors);
            } else {
                console.log(res.data);
                localStorage.setItem("user", JSON.stringify(res.data));
                localStorage.setItem("isAuthenticated", "true");
                navigate('/dashboard');
            }
        })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={submit}
                className="bg-white shadow-lg rounded-2xl w-full max-w-md p-8 space-y-6"
            >
                <h1 className="text-3xl font-bold text-center text-gray-800">
                    Login
                </h1>

                {errors.length > 0 && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-300 rounded-lg">
                        <ul className="list-disc pl-5 space-y-1 text-sm text-red-700">
                            {errors.map((error, index) => (
                                <li key={index}>{error}</li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="grid gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        placeholder="Enter your email"
                    />
                </div>

                <div className="grid gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        placeholder="Enter password"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 transition-colors rounded-lg text-white font-semibold py-2 shadow-md"
                >
                    Submit
                </button>
                <div className="text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <a
                        href="/register"
                        className="text-green-600 hover:text-green-700 font-medium"
                    >
                        Register
                    </a>
                </div>
            </form>
        </div>
    )
}

export default Login
