import { DepartmentType } from "./DepartmentType";

export interface Role {
  id: string;
  title: string;
  department: DepartmentType;
  isFilled: boolean;     //no duplicate filled roles
}
