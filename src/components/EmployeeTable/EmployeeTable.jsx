
// import React from "react";
// import "./EmployeeTable.css";

// function EmployeeTable({ employees, onEdit, onDelete }) {

//   return (
//     <div className="employee-table-container">

//       <div className="table-heading">
//         <div>
//           <h2>Employee Directory</h2>
//           <p>Manage and view all employee information</p>
//         </div>

//         <div className="employee-count">
//           Total Employees: {employees.length}
//         </div>
//       </div>

//       <div className="table-responsive">
//         <table className="employee-table">

//           <thead>
//             <tr>
//               <th>Employee ID</th>
//               <th>Full Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Date of Birth</th>
//               <th>Gender</th>
//               <th>Department</th>
//               <th>Designation</th>
//               <th>Joining Date</th>
//               <th>Employment Type</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {employees.length > 0 ? (
//               employees.map((emp) => (
//                 <tr key={emp.id}>

//                   <td className="employee-id">
//                     #{emp.id}
//                   </td>

//                   <td className="employee-name">
//                     {emp.name}
//                   </td>

//                   <td>{emp.email}</td>
//                   <td>{emp.phone}</td>
//                   <td>{emp.dob}</td>
//                   <td>{emp.gender}</td>
//                   <td>
//                     <span className="department-badge">
//                       {emp.department || "-"}
//                     </span>
//                   </td>
//                   <td>{emp.designation || "-"}</td>
//                   <td>{emp.joiningDate || "-"}</td>
//                   <td>{emp.employmentType || "-"}</td>

//                   <td>
//                     <div className="table-actions">

//                       <button
//                         className="table-edit-btn"
//                         onClick={() => onEdit(emp)}
//                       >
//                         Edit
//                       </button>

//                       <button
//                         className="table-delete-btn"
//                         onClick={() => onDelete(emp.id)}
//                       >
//                         Delete
//                       </button>

//                     </div>
//                   </td>

//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="11" className="empty-table">
//                   <div className="empty-state">
//                     <h3>No Employees Found</h3>
//                     <p>Click Add Employee to register your first employee.</p>
//                   </div>
//                 </td>
//               </tr>
//             )}
//           </tbody>

//         </table>
//       </div>

//     </div>
//   );
// }

// export default EmployeeTable;





import React from "react";
import "./EmployeeTable.css";
import { useEmployees } from "../context/EmployeeContext";


function EmployeeTable({ onEdit ,onDelete}) {

  const { employees, deleteEmployee } = useEmployees();
  console.log(employees)

  // return (
  //   <table>
  //     <thead>
  //       <tr>
  //         <th>ID</th>
  //         <th>Name</th>
  //         <th>Actions</th>
  //       </tr>
  //     </thead>

  //     <tbody>
  //       {employees.map((employee) => (
  //         <tr key={employee.id}>
  //           <td>{employee.id}</td>
  //           <td>{employee.name}</td>

  //           <td>
  //             <button onClick={() => onEdit(employee)}>
  //               Edit
  //             </button>

  //             <button onClick={() => deleteEmployee(employee.id)}>
  //               Delete
  //             </button>
  //           </td>
  //         </tr>
  //       ))}
  //     </tbody>
  //   </table>
  // );
  return (
    <div className="employee-table-container">

      <div className="table-heading">
        <div>
          <h2>Employee Directory</h2>
          <p>Manage and view all employee information</p>
        </div>

        <div className="employee-count">
          Total Employees: {employees.length}
        </div>
      </div>

      <div className="table-responsive">
        <table className="employee-table">

          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Date of Birth</th>
              <th>Gender</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Joining Date</th>
              <th>Employment Type</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((emp) => (
                <tr key={emp.id}>

                  <td className="employee-id">
                    #{emp.id}
                  </td>

                  <td className="employee-name">
                    {emp.name}
                  </td>

                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.dob}</td>
                  <td>{emp.gender}</td>
                  <td>
                    <span className="department-badge">
                      {emp.department || "-"}
                    </span>
                  </td>
                  <td>{emp.designation || "-"}</td>
                  <td>{emp.joiningDate || "-"}</td>
                  <td>{emp.employmentType || "-"}</td>

                  <td>
                    <div className="table-actions">

                      <button
                        className="table-edit-btn"
                        onClick={() => onEdit(emp)}
                      >
                        Edit
                      </button>

                      <button
                        className="table-delete-btn"
                        onClick={() => onDelete(emp.id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="11" className="empty-table">
                  <div className="empty-state">
                    <h3>No Employees Found</h3>
                    <p>Click Add Employee to register your first employee.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default EmployeeTable;
