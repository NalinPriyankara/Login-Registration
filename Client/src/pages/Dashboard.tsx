import React from 'react'
import Sidebar from '../components/Sidebar';

const Dashboard: React.FC = () => {
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col">
                <header className="bg-white shadow-sm px-8 py-5 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                </header>

                <main className="flex-1 p-8">
                    <div className="bg-white shadow-md rounded-2xl p-6 text-center">
                        <h2 className="text-xl font-semibold text-gray-700">
                            👋 Hi, <span className="text-green-600">{user?.name}</span>
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Welcome back! Here's what's happening today.
                        </p>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default Dashboard
