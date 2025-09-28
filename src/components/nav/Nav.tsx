import { Link } from "react-router-dom";
import { EmployeeList } from "../employee-list/EmployeeList";

function employee(){
  return EmployeeList ;
}
export function Nav() {
  return (
    <nav>
      <div className="links">
        <span>
          <Link to="/employees">Employees</Link>
        </span>
        <span>
          <Link to="/organization">Orginization</Link>
        </span>
      </div>
    </nav>
  );
}
