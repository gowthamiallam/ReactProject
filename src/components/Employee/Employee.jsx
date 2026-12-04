
import EmployeeFilters from '../EmployeeFilters/EmployeeFilters';
import EmployeeForm from '../EmployeeForm/EmployeeForm';
import EmployeeTable from '../EmployeeTable/EmployeeTable';

import './Employee.css';

function Employee() {
  return (
    <div className="employee-container">

      <h1>Employee Management System</h1>

      <EmployeeFilters />

      {/* <EmployeeForm /> */}

      <EmployeeTable />

    </div>
  );
}

export default Employee;
