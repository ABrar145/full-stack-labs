import { DepartmentType } from "./DepartmentType";

export interface Role {
  id: string;
  title: string;
  department: DepartmentType;
  isFilled: boolean;     // Business rule check (no duplicate filled roles)
}
