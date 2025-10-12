import  employeeData  from "../data/employees.json";
import type { Employee } from "../types/Employee";

export function getEmployees() {
  return employeeData;
}

export function getEmployeeById(employeeId: string): Employee {
  const foundEmployee = employeeData.find((e) => e.id === employeeId);

  if (!foundEmployee) {
    throw new Error(`Failed to fetch employee with ID ${employeeId}`);
  }

  return foundEmployee;
}

export async function createEmployee(employee: Employee) {
  employeeData.push(employee);
  return employee;
}

export async function updateEmployee(employee: Employee) {
  const index = employeeData.findIndex((e) => e.id === employee.id);

  if (index === -1) {
    throw new Error(`Failed to update employee with ID ${employee.id}`);
  }

  employeeData[index] = employee;
  return employeeData[index];
}

export async function deleteEmployee(employeeId: string) {
  const index = employeeData.findIndex((e) => e.id === employeeId);

  if (index === -1) {
    throw new Error(`Failed to delete employee with ID ${employeeId}`);
  }

  employeeData.splice(index, 1);
}
