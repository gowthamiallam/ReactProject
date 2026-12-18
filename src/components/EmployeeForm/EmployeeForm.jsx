// WITHOUT  CONTEXT API THE CODE
// import React from "react";
// import "./EmployeeForm.css";
// import { useRef } from "react";

// function EmployeeForm({ onAddEmployee, employeeToEdit, onClose }) {

//   const formRef = useRef(null);
//   const handleSubmit = (event) => {
//     event.preventDefault();

//     const formData = new FormData(event.currentTarget);
//     const employee = Object.fromEntries(formData.entries());
//     console.log(employee, "formdata");

//     onAddEmployee(employee);
//     // Reset form
//     formRef.current.reset();
//   };
//   function resetForm() {
//     // Reset form
//     formRef.current.reset();
//   }

//   return (
//     <div className="modal-overlay">
//       <div className="employee-form-modal">

//         <div className="form-header">
//           <div>
//             <h2>{employeeToEdit ? 'Edit Employee' : 'Add New Employee'}</h2>
//             {/* <p>Enter employee details below</p> */}
//           </div>

//           <button
//             type="button"
//             className="close-btn"
//             onClick={onClose}
//           >
//             ×
//           </button>
//           {/* <button
//             type="button"
//             className="close-btn"
//             onClick={() => {
//               setEditingEmployee(null);
//               setShowModal(true);
//             }}
//           >
//             + Add Employee
//           </button> */}
//         </div>

//         <form ref={formRef} onSubmit={handleSubmit}>

//           {/* Personal Information */}
//           <div className="form-section">
//             <h3>Personal Information</h3>

//             <div className="form-grid">

//               <div className="form-group">
//                 <label>Full Name *</label>
//                 <input
//                   type="text"
//                   name="name"
//                   placeholder="Enter full name"
//                   defaultValue={employeeToEdit?.name || ""}
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Date of Birth *</label>
//                 <input
//                   type="date"
//                   name="dob"
//                   defaultValue={employeeToEdit?.dob || ""}
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Gender *</label>
//                 <select name="gender" required defaultValue={employeeToEdit?.gender || ""}>
//                   <option value="" disabled>Select Gender</option>
//                   <option value="Male">Male</option>
//                   <option value="Female">Female</option>
//                   <option value="Other">Other</option>
//                 </select>
//               </div>

//               <div className="form-group">
//                 <label>Email Address *</label>
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="example@gmail.com"
//                   defaultValue={employeeToEdit?.email || ""}
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Phone Number *</label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   placeholder="Enter phone number"
//                   defaultValue={employeeToEdit?.phone || ""}
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Address</label>
//                 <input
//                   type="text"
//                   name="address"
//                   placeholder="Enter address"
//                   defaultValue={employeeToEdit?.address || ""}
//                 />
//               </div>

//             </div>
//           </div>

//           {/* Employment Details */}
//           <div className="form-section">
//             <h3>Employment Details</h3>

//             <div className="form-grid">

//               <div className="form-group">
//                 <label>Department *</label>
//                 <select name="department" required defaultValue={employeeToEdit?.department || ""}>
//                   <option value="" disabled>Select Department</option>
//                   <option value="IT">IT</option>
//                   <option value="HR">Human Resources</option>
//                   <option value="Finance">Finance</option>
//                   <option value="Marketing">Marketing</option>
//                   <option value="Sales">Sales</option>
//                 </select>
//               </div>

//               <div className="form-group">
//                 <label>Designation *</label>
//                 <input
//                   type="text"
//                   name="designation"
//                   placeholder="Enter designation"
//                   defaultValue={employeeToEdit?.designation || ""}
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Joining Date *</label>
//                 <input
//                   type="date"
//                   name="joiningDate"
//                   defaultValue={employeeToEdit?.joiningDate || ""}
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Employment Type</label>
//                 <select name="employmentType" defaultValue={employeeToEdit?.employmentType || ""}>
//                   <option value="" disabled>Select Employment Type</option>
//                   <option value="Full-time">Full-time</option>
//                   <option value="Part-time">Part-time</option>
//                   <option value="Contract">Contract</option>
//                   <option value="Intern">Intern</option>
//                 </select>
//               </div>

//             </div>
//           </div>

//           {/* Form Buttons */}
//           <div className="form-actions">
//             <button
//               type="button"
//               className="cancel-btn"
//               onClick={onClose}
//             >
//               Cancel
//             </button>
//             <button
//               type="button"
//               className="cancel-btn"
//               onClick={resetForm}
//             >
//               Reset
//             </button>

//             <button type="submit" className="save-btn">
//               {employeeToEdit ? "Update Employee" : "+ Save Employee"}
//             </button>
//           </div>

//         </form>
//       </div>
//     </div>
//   );
// }

// export default EmployeeForm;



// WITH CONTEXT API THE CODE

import React, { useRef, useEffect } from 'react';
import './EmployeeForm.css';
import { useEmployees } from '../context/EmployeeContext';

function EmployeeForm({ onAddEmployee, employeeToEdit, onClose, resetForm }) {

  const formRef = useRef(null);
  const { resetTrigger } = useEmployees();

  // Reset form when resetTrigger changes
  useEffect(() => {
    if (formRef.current) {
      formRef.current.reset();
    }
  }, [resetTrigger]);

  // Populate form when editing an employee
  useEffect(() => {

    if (employeeToEdit && formRef.current) {

      Object.entries(employeeToEdit).forEach(([key, value]) => {

        const field = formRef.current.elements.namedItem(key);

        if (field) {
          field.value = value ?? '';
        }

      });

    }

  }, [employeeToEdit]);

  // Handle form submission
  const handleSubmit = (event) => {

    event.preventDefault();

    // Get form data
    const formData = new FormData(event.currentTarget);

    // Convert FormData into object
    const employee = Object.fromEntries(formData.entries());

    // Send employee data to Context API
    onAddEmployee(employee);

    // Reset form
    formRef.current.reset();

  };

  return (
    <div className="modal-overlay">
      <div className="employee-form-modal">

        <div className="form-header">
          <div>
            <h2>{employeeToEdit ? 'Edit Employee' : 'Add New Employee'}</h2>
            {/* <p>Enter employee details below</p> */}
          </div>

          <button
            type="button"
            className="close-btn"
            onClick={onClose}
          >
            ×
          </button>
          {/* <button
            type="button"
            className="close-btn"
            onClick={() => {
              setEditingEmployee(null);
              setShowModal(true);
            }}
          >
            + Add Employee
          </button> */}
        </div>

        <form ref={formRef} onSubmit={handleSubmit}>

          {/* Personal Information */}
          <div className="form-section">
            <h3>Personal Information</h3>

            <div className="form-grid">

              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  defaultValue={employeeToEdit?.name || ""}
                  required
                />
              </div>

              <div className="form-group">
                <label>Date of Birth *</label>
                <input
                  type="date"
                  name="dob"
                  defaultValue={employeeToEdit?.dob || ""}
                  required
                />
              </div>

              <div className="form-group">
                <label>Gender *</label>
                <select name="gender" required defaultValue={employeeToEdit?.gender || ""}>
                  <option value="" disabled>Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  defaultValue={employeeToEdit?.email || ""}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  defaultValue={employeeToEdit?.phone || ""}
                  required
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  placeholder="Enter address"
                  defaultValue={employeeToEdit?.address || ""}
                />
              </div>

            </div>
          </div>

          {/* Employment Details */}
          <div className="form-section">
            <h3>Employment Details</h3>

            <div className="form-grid">

              <div className="form-group">
                <label>Department *</label>
                <select name="department" required defaultValue={employeeToEdit?.department || ""}>
                  <option value="" disabled>Select Department</option>
                  <option value="IT">IT</option>
                  <option value="HR">Human Resources</option>
                  <option value="Finance">Finance</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                </select>
              </div>

              <div className="form-group">
                <label>Designation *</label>
                <input
                  type="text"
                  name="designation"
                  placeholder="Enter designation"
                  defaultValue={employeeToEdit?.designation || ""}
                  required
                />
              </div>

              <div className="form-group">
                <label>Joining Date *</label>
                <input
                  type="date"
                  name="joiningDate"
                  defaultValue={employeeToEdit?.joiningDate || ""}
                  required
                />
              </div>

              <div className="form-group">
                <label>Employment Type</label>
                <select name="employmentType" defaultValue={employeeToEdit?.employmentType || ""}>
                  <option value="" disabled>Select Employment Type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Intern">Intern</option>
                </select>
              </div>

            </div>
          </div>

          {/* Form Buttons */}
          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="button"
              className="cancel-btn"
              onClick={resetForm}
            >
              Reset
            </button>

            <button type="submit" className="save-btn">
              {employeeToEdit ? "Update Employee" : "+ Save Employee"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;
