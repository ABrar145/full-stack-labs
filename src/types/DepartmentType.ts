export const DepartmentType = {
  HR: "Human Resources",
  IT: "Information Technology",
  FINANCE: "Finance",
  SALES: "Sales",
  MARKETING: "Marketing",
  OPERATIONS: "Operations",
} as const;

export type DepartmentType = (typeof DepartmentType)[keyof typeof DepartmentType];
