import EmployeeForm from '../EmployeeForm/EmployeeForm';
import EmployeeTable from '../EmployeeTable/EmployeeTable';
import { useState, useEffect } from 'react';
import './Employee.css';

function Employee() {

  // Control the modal popup
  const [showModal, setShowModal] = useState(false);

  // Load employees from localStorage
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem('employees');

    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });

  // Add employee to the table
  const handleAddEmployee = (employee) => {

    const newEmployee = {
      ...employee,
      id: Date.now()
    };

    setEmployees((prevEmployees) => [
      ...prevEmployees,
      newEmployee
    ]);

    // Close modal after saving
    setShowModal(false);
  };

  // Save employees to localStorage
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  // console.log(employees)

  return (
    <div className="employee-container">

      {/* Employee page heading */}
      <div className="employee-header">

        {/* <h2>Employee List</h2> */}

        <button
          type="button"
          className="add-employee-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Employee
        </button>

      </div>

      {/* Employee table */}
      <EmployeeTable employees={employees} />

      {/* Employee form modal */}
      {showModal && (
        <EmployeeForm
          onAddEmployee={handleAddEmployee}
          onClose={() => setShowModal(false)}
        />
      )}

    </div>
  );
}

export default Employee;
