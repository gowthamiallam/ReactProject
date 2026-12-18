// WITHOUT  CONTEXT API THE CODE
// import EmployeeForm from '../EmployeeForm/EmployeeForm';
// import EmployeeTable from '../EmployeeTable/EmployeeTable';
// import { useState, useEffect } from 'react';
// import './Employee.css';

// function Employee() {

//   // Control the modal popup
//   const [showModal, setShowModal] = useState(false);

//   // Load employees from localStorage
//   const [employees, setEmployees] = useState(() => {
//     const savedEmployees = localStorage.getItem('employees');

//     return savedEmployees ? JSON.parse(savedEmployees) : [];
//   });

//   // Add employee to the table
//   const handleAddEmployee = (employee) => {

//     const newEmployee = {
//       ...employee,
//       id: Date.now()
//     };

//     setEmployees((prevEmployees) => [
//       ...prevEmployees,
//       newEmployee
//     ]);

//     // Close modal after saving
//     setShowModal(false);
//   };

//   // Save employees to localStorage
//   useEffect(() => {
//     localStorage.setItem('employees', JSON.stringify(employees));
//   }, [employees]);

//   // console.log(employees)

//   //Edit employee from the table 
//   const [editingEmployee, setEditingEmployee] = useState(null);
//   const handleEditEmployee = (employee) => {
//     setEditingEmployee(employee);
//     setShowModal(true);
//   };

//   const handleSaveEmployee = (employee) => {

//     if (editingEmployee) {

//       // Update existing employee
//       setEmployees((prevEmployees) =>
//         prevEmployees.map((emp) =>
//           emp.id === editingEmployee.id
//             ? { ...employee, id: emp.id }
//             : emp
//         )
//       );

//     } else {

//       // Add new employee
//       const newEmployee = {
//         ...employee,
//         id: Date.now()
//       };

//       setEmployees((prevEmployees) => [
//         ...prevEmployees,
//         newEmployee
//       ]);

//     }

//     setShowModal(false);
//     setEditingEmployee(null);
//   };

//   //Delete Employee from the table 
//   const handleDeleteEmployee = (id) => {

//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this employee?"
//     );

//     if (confirmDelete) {
//       setEmployees((prevEmployees) =>
//         prevEmployees.filter((emp) => emp.id !== id)
//       );
//     }
//   };

//   // HTML CODEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
//   return (
//     <div className="employee-container">

//       {/* Employee page heading */}
//       <div className="employee-header">

//         {/* <h2>Employee List</h2> */}

//         <button
//           type="button"
//           className="add-employee-btn"
//           onClick={() => setShowModal(true)}
//         >
//           + Add Employee
//         </button>

//       </div>

//       {/* Employee table */}
//       <EmployeeTable employees={employees} onEdit={handleEditEmployee} onDelete={handleDeleteEmployee} />

//       {/* Employee form modal */}
//       {/* {showModal && (
//         <EmployeeForm
//           onAddEmployee={handleAddEmployee}
//           onClose={() => setShowModal(false)}
//         />
//       )} */}
//       {showModal && (
//         <EmployeeForm
//           onAddEmployee={handleSaveEmployee}
//           employeeToEdit={editingEmployee}
//           onClose={() => {
//             setShowModal(false);
//             setEditingEmployee(null);
//           }}
//         />
//       )}

//     </div>
//   );
// }

// export default Employee;


// WITH  CONTEXT API THE CODE
import EmployeeForm from '../EmployeeForm/EmployeeForm';
import EmployeeTable from '../EmployeeTable/EmployeeTable';
import { useEmployees } from '../context/EmployeeContext';
import './Employee.css';

function Employee() {

  // Access Context API values
  const {
    employees,
    showModal,
    editingEmployee,
    openAddModal,
    openEditModal,
    closeModal,
    saveEmployee,
    deleteEmployee,
    resetForm,
  } = useEmployees();

  return (
    <div className="employee-container">

      {/* Employee page heading */}
      <div className="employee-header">

        <button
          type="button"
          className="add-employee-btn"
          onClick={openAddModal}
        >
          + Add Employee
        </button>

      </div>

      {/* Employee table */}
      <EmployeeTable
        employees={employees}
        onEdit={openEditModal}
        onDelete={deleteEmployee}
      />

      {/* Employee form modal */}
      {showModal && (
        <EmployeeForm
          onAddEmployee={saveEmployee}
          employeeToEdit={editingEmployee}
          onClose={closeModal}
          resetForm={resetForm}
        />
      )}

    </div>
  );
}

export default Employee;
