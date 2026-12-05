
import EmployeeFilters from '../EmployeeFilters/EmployeeFilters';
import EmployeeForm from '../EmployeeForm/EmployeeForm';
import EmployeeTable from '../EmployeeTable/EmployeeTable';

import './Employee.css';

function Employee() {
  //TYPESCRIPT OR JAVASCRIPT PART

  //PASS THE DATA 
  const employeeName = "Venkatesh";
  const employeLastName = "Vadduri";
  const employeeDepartment = "IT";
  const employeeSalary = 2500000;

  const employees = [
    { id: 1, name: "venkatesh", department: "IT", salary: 50000 },
    { id: 2, name: "sravan", department: "HR", salary: 45000 },
    { id: 3, name: "gowthami", department: "Finance", salary: 55000 }
  ];


  const addEmployee = (employee) => {
    console.log("New Employee:", employee);
  };


  //HTML PART 
  return (
    <div className="employee-container">

      <h1>Employee Management System</h1>

      {/* <EmployeeFilters /> */}

      <EmployeeForm onAddEmployee={addEmployee} />


      {/* Static data  */}

      {/* <EmployeeTable /> */}

      {/* /* using mulitple or single props */}

      {/* <EmployeeTable
        name={employeeName}
        lname={employeLastName}
        department={employeeDepartment}
        salary={employeeSalary}
      /> */}

      {/* /* using array of list using props */}
      <EmployeeTable employees={employees} />


    </div>
  );
}

export default Employee;
