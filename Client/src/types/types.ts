export interface Department {
    id: number;
    name: string;
    employees?: Employee[];
}

export interface Employee {
    id?: number;
    first_name: string;
    last_name: string;
    email: string;
    department_id: number;
    project_id?: number;
    project?: Project;
}

export interface Project {
    id?: number;
    name: string;
    description?: string;
    start_date?: string;
    end_date?: string;
    employee_id?: number;
}

export interface PaginatedEmployees {
  data: Employee[];
  current_page: number;
  last_page: number;
  total: number;
}
