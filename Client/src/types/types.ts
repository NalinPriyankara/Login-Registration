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
}