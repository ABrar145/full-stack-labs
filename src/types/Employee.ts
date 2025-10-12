export interface Employee {
  id: string;
  name: string;
  roleId: string;        // Reference to the Role this employee has
  department: string;
}
