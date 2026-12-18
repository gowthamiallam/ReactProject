// import './Content.css';
// function Content() {
//     return (
//         <div className="content">
//             <h2>This is the main content of my website.</h2>
//         </div>
//     )
// }
// export default Content;


// import EmployeeFilters from '../EmployeeFilters/EmployeeFilters';
// import EmployeeForm from '../EmployeeForm/EmployeeForm';
// import EmployeeTable from '../EmployeeTable/EmployeeTable';
// import { useState, useEffect } from "react";
// import './Employee.css';

// function Employee() {
//   //TYPESCRIPT OR JAVASCRIPT PART

//   //PASS THE DATA
//   const employeeName = "Venkatesh";
//   const employeLastName = "Vadduri";
//   const employeeDepartment = "IT";
//   const employeeSalary = 2500000;

//   // const employees = [
//   //   { id: 1, name: "venkatesh", department: "IT", salary: 50000 },
//   //   { id: 2, name: "sravan", department: "HR", salary: 45000 },
//   //   { id: 3, name: "gowthami", department: "Finance", salary: 55000 }
//   // ];


//   const addEmployee = (employee) => {
//     console.log("New Employee:", employee);
//   };


//   //USESTATE IN REACT
//   // First, we'll create a state variable to store all employees.
//   // employees stores the list of employees.
//   // setEmployees updates that list.
//   // [] means we start with an empty employee list.

//   // const [employees, setEmployees] = useState([]);

//   // const [employees, setEmployees] = useState(() => {
//   //   const savedEmployees = localStorage.getItem("employees");

//   //   return savedEmployees ? JSON.parse(savedEmployees) : [];
//   // });


//   // When the form submits this function will run
//   // The spread operator ...prevEmployees keeps the existing employees.The new employee is added at the end.

//   const handleAddEmployee = (employee) => {
//     console.log(employee, "object")
//     const newEmployee = {
//       ...employee,
//       id: Date.now()
//     };

//     //Updates the employess using set employees
//     setEmployees((prevEmployees) => [
//       ...prevEmployees,
//       newEmployee,
//     ]);
//   };

//   useEffect(() => {
//     localStorage.setItem("employees", JSON.stringify(employees));
//   }, [employees]);
//   // const handleAddEmployee = (employee) => {
//   //   const newEmployee = {
//   //     ...employee,
//   //     id: Date.now()
//   //   };

//   //   setEmployees((prevEmployees) => [
//   //     ...prevEmployees,
//   //     newEmployee
//   //   ]);

//   //   console.log(newEmployee);
//   // };

//   // Control the modal popup
//   const [showModal, setShowModal] = useState(false);
//   // Load employees from localStorage

//   const [employees, setEmployees] = useState(() => {
//     const savedEmployees = localStorage.getItem('employees');

//     return savedEmployees ? JSON.parse(savedEmployees) : [];
//   });

//   //HTML PART
//   return (
//     <div className="employee-container">

//       {/* <h1>Employee Management System</h1> */}

//       {/* <EmployeeFilters /> */}

//       {/* <EmployeeForm onAddEmployee={addEmployee} /> */}


//       {/* Static data  */}

//       {/* <EmployeeTable /> */}

//       {/* /* using mulitple or single props */}

//       {/* <EmployeeTable
//         name={employeeName}
//         lname={employeLastName}
//         department={employeeDepartment}
//         salary={employeeSalary}
//       /> */}

//       {/* /* using array of list using props */}
//       {/* <EmployeeTable employees={employees} /> */}



//       <>
//         <EmployeeForm
//           onAddEmployee={handleAddEmployee}
//         />

//         <EmployeeTable employees={employees} />
//       </>

//     </div>
//   );
// }

// export default Employee;




// import React from "react";
// import "./EmployeeForm.css";



// import './EmployeeForm.css';
// import { useRef } from "react";
// function EmployeeForm(props) {

//   // TYPESCRIPT OR JAVASCRIPTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT
//   // const submit = () => {

//   //   const employee = {
//   //     id: 1,
//   //     name: "John",
//   //     department: "IT",
//   //     salary: 50000
//   //   };

//   //   props.onAddEmployee(employee);
//   // };

//   const formRef = useRef(null);
//   //We can write the function in both ways like normal function as well as call back function
//   function submit(event) {
//     event.preventDefault();
//     const formData = new FormData(event.currentTarget);
//     const employee = Object.fromEntries(formData.entries());
//     console.log("Employee Details:", employee);
//   }

//   // (or)
//   // const submit = () => {
//   //   console.log("test");
//   // };


//   function submitForm(event){
//      event.preventDefault();

//     const formData = new FormData(event.currentTarget);
//     const employee = Object.fromEntries(formData.entries());

//     console.log("Employee Details on submit form new function:", employee);

//     const addEmployeeObj = {
//       name: employee.firstName + " " + employee.lastName,
//       dob: employee.dateOfBirth,
//       gender: employee.gender,
//     };

//     console.log(addEmployeeObj);

//     props.onAddEmployee(addEmployeeObj);

//     // Reset form
//     formRef.current.reset();
//   }
//   const handleSubmit = (event) => {
//     event.preventDefault();

//     const formData = new FormData(event.currentTarget);
//     const employee = Object.fromEntries(formData.entries());

//     console.log("Employee Details:", employee);

//     const addEmployeeObj = {
//       name: employee.firstName + " " + employee.lastName,
//       dob: employee.dateOfBirth,
//       gender: employee.gender,
//     };

//     console.log(addEmployeeObj);

//     props.onAddEmployee(addEmployeeObj);

//     // Reset form
//     formRef.current.reset();
//   };

//   const handleReset = () => {
//     setEmployee({
//       name: "",
//       dob: "",
//       gender: "",
//     });
//   };

//   // const [formData, setFormData] = useState({
//   //   name: "",
//   //   dob: "",
//   //   gender: "",
//   // });

//   // const handleSubmit = (e) => {
//   //   const { name, value } = e.target;

//   //   setFormData((prevData) => ({
//   //     ...prevData,
//   //     [name]: value
//   //   }));
//   // };















//   // HTML CODESSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS


//   return (
//     <form ref={formRef} onSubmit={submitForm}>

//       <section className="form-section">
//         <h2>1. Personal Information</h2>

//         <div className="form-grid">

//           <div>
//             <label>First Name</label>
//             <input
//               type="text"
//               name="firstName"
//               placeholder="First Name"
//             />
//           </div>

//           <div>
//             <label>Last Name</label>
//             <input
//               type="text"
//               name="lastName"
//               placeholder="Last Name"
//             />
//           </div>

//           <div>
//             <label>Date of Birth</label>
//             <input
//               type="date"
//               name="dateOfBirth"
//             />
//           </div>

//           <div>
//             <label>Gender</label>
//             <select name="gender">
//               <option value="">Select Gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>

//         </div>
//       </section>

//       {/* <section className="form-section">
//         <h2>2. Contact Information</h2>

//         <div className="form-grid">

//           <div>
//             <label>Email</label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//             />
//           </div>

//           <div>
//             <label>Phone Number</label>
//             <input
//               type="tel"
//               name="phoneNumber"
//               placeholder="Phone Number"
//             />
//           </div>

//           <div>
//             <label>Address</label>
//             <input
//               type="text"
//               name="address"
//               placeholder="Address"
//             />
//           </div>

//           <div>
//             <label>City</label>
//             <input
//               type="text"
//               name="city"
//               placeholder="City"
//             />
//           </div>

//         </div>
//       </section> */}

//       <div className="form-actions">
//         <button type="reset" className="reset-btn">
//           Reset
//         </button>

//         <button type="submit" className="save-btn">
//           Save Employee
//         </button>
//       </div>

//     </form>
//   );
// }

// export default EmployeeForm;








// Employee.jsx

// Main employee component

// EmployeeFilters -Search/filter


// EmployeeForm - Add/edit


// EmployeeTable -Display/delete
