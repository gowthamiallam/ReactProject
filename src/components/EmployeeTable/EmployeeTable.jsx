
import './EmployeeTable.css';

// function EmployeeTable() {

//   // STATIC DATA
//   const employees = [
//     {
//       id: 'EMP001',
//       name: 'John Smith',
//       email: 'john@gmail.com',
//       department: 'IT',
//       designation: 'Developer',
//       salary: '45000'
//     },
//     {
//       id: 'EMP002',
//       name: 'David Brown',
//       email: 'david@gmail.com',
//       department: 'HR',
//       designation: 'Manager',
//       salary: '40000'
//     }
//   ];

//   return (
//     <div className="table-section">

//       <h2>Employee List</h2>

//       <table>
//         <thead>
//           <tr>
//             <th>Employee ID</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Department</th>
//             <th>Designation</th>
//             <th>Salary</th>
//             <th>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {employees.map((employee) => (
//             <tr key={employee.id}>
//               <td>{employee.id}</td>
//               <td>{employee.name}</td>
//               <td>{employee.email}</td>
//               <td>{employee.department}</td>
//               <td>{employee.designation}</td>
//               <td>£{employee.salary}</td>
//               <td>
//                 <button className="edit-btn">
//                   Edit
//                 </button>

//                 <button className="delete-btn">
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//     </div>
//   );

// }
// function EmployeeTable(props) {

//   return (
//     <div>
//       <h2>Employee Details</h2>

//       <p>Name: {props.name}</p>
//       <p>Last Name: {props.lname}</p>
//       <p>Department: {props.department}</p>
//       <p>Salary: £{props.salary}</p>
//     </div>
//   );
// }
function EmployeeTable(props) {

  return (
    <div className="table-section">

      <h2>Employee List</h2>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Date Of Birth</th>
            <th>Gender</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {props.employees.map((emp,index) => (
            <tr key={index}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.dob}</td>
              <td>{emp.gender}</td>
              {/* <td>{emp.department}</td>
              <td>{emp.salary}</td> */}
              <td>
                <button className="edit-btn">
                  Edit
                </button>

                <button className="delete-btn">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
