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
import Projects from "./pages/Projects"
import AddProject from "./pages/AddProject"
import EditProject from "./pages/EditProject"
import AddDepartment from "./pages/AddDepartment"
import EditDepartment from "./pages/EditDepartment"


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
        
        {isAuthenticated && (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/users" element={<Users />} />
            <Route path="/permissions" element={<Permissions />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/departments/add" element={<AddDepartment />} />
            <Route path="/departments/edit/:id" element={<EditDepartment />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/employees/add" element={<AddEmployee />} />
            <Route path="/employees/edit/:id" element={<EditEmployee />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/add" element={<AddProject />} />
            <Route path="/projects/edit/:id" element={<EditProject />} />
          </>
        )}
      </Routes>
    </>
  )
}

export default App
