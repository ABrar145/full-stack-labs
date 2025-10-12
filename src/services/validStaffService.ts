import * as employeeRepo from "../apis/employeeRepo";
import type { Role } from "../types/Role";
import type { Employee } from "../types/Employee";

/**
 * Validate Employee Form
 * - Checks that name fields have at least 3 characters
 * - Can be extended later for department or role ID checks
 */
export function validateEmployee(employee: Employee) {
  const errors = new Map<string, string>();

  if (!employee.name || employee.name.trim().length < 3) {
    errors.set("name", "Employee name must be at least 3 characters long.");
  }

  if (!employee.roleId) {
    errors.set("role", "Please assign a role to the employee.");
  }

  return {
    isValid: errors.size === 0,
    errors,
  };
}

/**
 * Validate Role Form
 * - Name must have at least 3 characters
 * - Role cannot be created if it's already filled
 */
export function validateRole(role: Role) {
  const errors = new Map<string, string>();

  if (!role.title || role.title.trim().length < 3) {
    errors.set("title", "Role name must be at least 3 characters long.");
  }

  const allEmployees = employeeRepo.getEmployees();
  const roleAlreadyFilled = allEmployees.some((e) => e.roleId === role.id);

  if (roleAlreadyFilled) {
    errors.set("filled", "This role is already filled by another employee.");
  }

  return {
    isValid: errors.size === 0,
    errors,
  };
}