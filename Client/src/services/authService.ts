import axios from "axios";
import type { Employee, Department, Project, PaginatedEmployees } from "../types/types";

const APP_URL = 'http://localhost:8000/api';

export const register = (data: any) => axios.post(`${APP_URL}/register`, data);
export const login = (data: any) => axios.post(`${APP_URL}/login`, data);
export const profile = (data: any, token: string) => axios.post(`${APP_URL}/profile`, data, {
    headers:{
        Authorization: `Bearer ${token}`
    }
});

export const getDepartments = () => axios.get<Department[]>(`${APP_URL}/departments/`);
export const createDepartment = (department: Partial<Department>) => axios.post<Department>(`${APP_URL}/departments/`, department);
export const updateDepartment = (id: number, department: Partial<Department>) => axios.put<Department>(`${APP_URL}/departments/${id}`, department);
export const deleteDepartment = (id: number) => axios.delete(`${APP_URL}/departments/${id}`);

//export const getEmployees = () => axios.get<Employee[]>(`${APP_URL}/employees/`);
export const getEmployees = (page: number = 1) => {
    return axios.get<PaginatedEmployees>(`${APP_URL}/employees?page=${page}`);
};
export const createEmployee = (employee: Employee) => axios.post<Employee>(`${APP_URL}/employees/`, employee);
export const updateEmployee = (id: number, employee: Employee) => axios.put<Employee>(`${APP_URL}/employees/${id}`, employee);
export const deleteEmployee = (id: number) => axios.delete(`${APP_URL}/employees/${id}`);

export const getProjects = () => axios.get<Project[]>(`${APP_URL}/projects/`);
export const createProject = (project: Partial<Project>) => axios.post<Project>(`${APP_URL}/projects/`, project);
export const updateProject = (id: number, project: Partial<Project>) => axios.put<Project>(`${APP_URL}/projects/${id}`, project);
export const deleteProject = (id: number) => axios.delete(`${APP_URL}/projects/${id}`);