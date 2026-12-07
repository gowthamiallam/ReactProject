
import EmployeeFilters from '../EmployeeFilters/EmployeeFilters';
import EmployeeForm from '../EmployeeForm/EmployeeForm';
import EmployeeTable from '../EmployeeTable/EmployeeTable';
import { useState, useEffect } from "react";
import './Employee.css';

function Employee() {
  //TYPESCRIPT OR JAVASCRIPT PART

  //PASS THE DATA 
  const employeeName = "Venkatesh";
  const employeLastName = "Vadduri";
  const employeeDepartment = "IT";
  const employeeSalary = 2500000;

  // const employees = [
  //   { id: 1, name: "venkatesh", department: "IT", salary: 50000 },
  //   { id: 2, name: "sravan", department: "HR", salary: 45000 },
  //   { id: 3, name: "gowthami", department: "Finance", salary: 55000 }
  // ];


  const addEmployee = (employee) => {
    console.log("New Employee:", employee);
  };


  //USESTATE IN REACT 
  // First, we'll create a state variable to store all employees.
  // employees stores the list of employees.
  // setEmployees updates that list.
  // [] means we start with an empty employee list.

  // const [employees, setEmployees] = useState([]);

  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");

    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });


  // When the form submits this function will run
  // The spread operator ...prevEmployees keeps the existing employees.The new employee is added at the end.

  const handleAddEmployee = (employee) => {
    console.log(employee,"object")
    const newEmployee = {
      ...employee,
      id: Date.now()
    };

    //Updates the employess using set employees 
    setEmployees((prevEmployees) => [
      ...prevEmployees,
      newEmployee,
    ]);
  };

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);
  // const handleAddEmployee = (employee) => {
  //   const newEmployee = {
  //     ...employee,
  //     id: Date.now()
  //   };

  //   setEmployees((prevEmployees) => [
  //     ...prevEmployees,
  //     newEmployee
  //   ]);

  //   console.log(newEmployee);
  // };

  //HTML PART 
  return (
    <div className="employee-container">

      {/* <h1>Employee Management System</h1> */}

      {/* <EmployeeFilters /> */}

      {/* <EmployeeForm onAddEmployee={addEmployee} /> */}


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
      {/* <EmployeeTable employees={employees} /> */}



      <>
        <EmployeeForm
          onAddEmployee={handleAddEmployee}
        />

        <EmployeeTable employees={employees} />
      </>

    </div>
  );
}

export default Employee;
