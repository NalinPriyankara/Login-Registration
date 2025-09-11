import { Route, Routes, useLocation } from "react-router-dom"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Profile from "./pages/Profile"
import { useEffect, useState } from "react"
import Users from "./pages/Users"
import Permissions from "./pages/Permissions"
import Departments from "./pages/Departments"
import Employees from "./pages/Employees"
import AddEmployee from "./pages/AddEmployee"
import EditEmployee from "./pages/EditEmployee"


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    setIsAuthenticated(auth === "true");
  }, [location])

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/employees/add" element={<AddEmployee />} />
        <Route path="/employees/edit/:id" element={<EditEmployee />} />
        {isAuthenticated && (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/users" element={<Users />} />
            <Route path="/permissions" element={<Permissions />} />
          </>
        )}
      </Routes>
    </>
  )
}

export default App
