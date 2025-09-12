import axios from "axios";
import type { Employee, Department, Project, PaginatedEmployees, PaginatedDepartments, PaginatedProjects } from "../types/types";

const API_URL = 'http://localhost:8000/api';

export const register = (data: any) => axios.post(`${API_URL}/register`, data);
export const login = (data: any) => axios.post(`${API_URL}/login`, data);
export const profile = (data: any, token: string) => axios.post(`${API_URL}/profile`, data, {
    headers:{
        Authorization: `Bearer ${token}`
    }
});

//export const getDepartments = () => axios.get<Department[]>(`${API_URL}/departments/`);
export const getDepartments = (page: number = 1, perPage: number = 2) => {
    return axios.get<PaginatedDepartments>(`${API_URL}/departments?page=${page}&per_page=${perPage}`);
}
export const getDepartmentById = (id: number) => axios.get<Department>(`${API_URL}/departments/${id}`);
export const createDepartment = (department: Partial<Department>) => axios.post<Department>(`${API_URL}/departments/`, department);
export const updateDepartment = (id: number, department: Partial<Department>) => axios.put<Department>(`${API_URL}/departments/${id}`, department);
export const deleteDepartment = (id: number) => axios.delete(`${API_URL}/departments/${id}`);

//export const getEmployees = () => axios.get<Employee[]>(`${API_URL}/employees/`);
export const getEmployees = (page: number = 1) => {
    return axios.get<PaginatedEmployees>(`${API_URL}/employees?page=${page}`);
};
export const getEmployeeById = (id: number) => axios.get<Employee>(`${API_URL}/employees/${id}`);
export const createEmployee = (employee: Employee) => axios.post<Employee>(`${API_URL}/employees/`, employee);
export const updateEmployee = (id: number, employee: Employee) => axios.put<Employee>(`${API_URL}/employees/${id}`, employee);
export const deleteEmployee = (id: number) => axios.delete(`${API_URL}/employees/${id}`);

export const getProjects = () => axios.get<Project[]>(`${API_URL}/projects/`);
// export const getProjects = (page: number = 1, perPage: number = 2) => {
//     return axios.get<PaginatedProjects>(`${API_URL}/projects?page=${page}&per_page=${perPage}`);
// };
export const getProjectById = (id: number) => axios.get<Project>(`${API_URL}/projects/${id}`);
export const createProject = (project: Partial<Project>) => axios.post<Project>(`${API_URL}/projects/`, project);
export const updateProject = (id: number, project: Partial<Project>) => axios.put<Project>(`${API_URL}/projects/${id}`, project);
export const deleteProject = (id: number) => axios.delete(`${API_URL}/projects/${id}`);