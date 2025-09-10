import React from "react";
import Sidebar from "../components/Sidebar";

const Users: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm px-8 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Users</h1>
        </header>

        <main className="flex-1 p-6">
          <div className="bg-white shadow-lg rounded-2xl p-6 max-w-3xl mx-auto">
            <h2 className="text-xl font-bold mb-4">Manage Users</h2>
            <p className="text-gray-600 mb-4">
              Here you can view, add, edit, or remove users.
            </p>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Users;
