import { useState } from "react";
import employeesJson from "../../data/employees.json";

interface EmployeeDepartment {
  department: string;
  employees: string[];
}

export function EmployeeList() {
  const [search, setSearch] = useState("");
  const departmentsEmployees = new Array<EmployeeDepartment>();

  const populateDepartmentEmployees = () => {
    for (const department of Object.keys(employeesJson.departments)) {
      const departmentEmployee: EmployeeDepartment = {
        department,
        employees: [],
      };
      for (const employee of (employeesJson.departments as any)[department]) {
        departmentEmployee.employees.push(employee);
      }
      departmentsEmployees.push(departmentEmployee);
    }
  };
  populateDepartmentEmployees();

  const filteredDepartments = departmentsEmployees
  .map((dept) => ({
    department: dept.department,
    employees: dept.employees.filter(
      (emp) =>
        emp.toLowerCase().includes(search.toLowerCase()) ||
      dept.department.toLowerCase().includes(search.toLowerCase())
    )
  }))
  .filter((dept) => dept.employees.length > 0);
  return (
    <main>
      <h2>Employee Directory</h2>

      <input
        type="text"
        placeholder="Search by name or department"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div id="employee-list">
        {filteredDepartments.map((x, i) => (
          <div key={i}>
            <h2>{x.department}</h2>
            <ul>
              <li className="employee">
                {x.employees.map((y, i) => (
                  <div key={i}>{y}</div>
                ))}
              </li>
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}
