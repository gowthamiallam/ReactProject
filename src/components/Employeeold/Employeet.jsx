
import './Employeet.css';

function Employee() {
  return (
    <div className="employee-container">

      <h1>Employee Management old</h1>

      {/* Section 1: Personal Information */}
      <section className="form-section">
        <h2>1. Personal Information</h2>

        <div className="form-grid">
          <div>
            <label>First Name</label>
            <input type="text" placeholder="Enter first name" />
          </div>

          <div>
            <label>Last Name</label>
            <input type="text" placeholder="Enter last name" />
          </div>

          <div>
            <label>Date of Birth</label>
            <input type="date" />
          </div>

          <div>
            <label>Gender</label>
            <select>
              <option>Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>
      </section>

      {/* Section 2: Contact Information */}
      <section className="form-section">
        <h2>2. Contact Information</h2>

        <div className="form-grid">
          <div>
            <label>Email</label>
            <input type="email" placeholder="Enter email" />
          </div>

          <div>
            <label>Phone Number</label>
            <input type="tel" placeholder="Enter phone number" />
          </div>

          <div>
            <label>Address</label>
            <input type="text" placeholder="Enter address" />
          </div>

          <div>
            <label>City</label>
            <input type="text" placeholder="Enter city" />
          </div>
        </div>
      </section>

      {/* Section 3: Employment Information */}
      <section className="form-section">
        <h2>3. Employment Information</h2>

        <div className="form-grid">
          <div>
            <label>Employee ID</label>
            <input type="text" placeholder="Enter employee ID" />
          </div>

          <div>
            <label>Department</label>
            <select>
              <option>Select Department</option>
              <option>IT</option>
              <option>HR</option>
              <option>Finance</option>
              <option>Marketing</option>
            </select>
          </div>

          <div>
            <label>Designation</label>
            <input type="text" placeholder="Enter designation" />
          </div>

          <div>
            <label>Joining Date</label>
            <input type="date" />
          </div>
        </div>
      </section>

      {/* Section 4: Salary Information */}
      <section className="form-section">
        <h2>4. Salary Information</h2>

        <div className="form-grid">
          <div>
            <label>Basic Salary</label>
            <input type="number" placeholder="Enter basic salary" />
          </div>

          <div>
            <label>Allowance</label>
            <input type="number" placeholder="Enter allowance" />
          </div>

          <div>
            <label>Employment Type</label>
            <select>
              <option>Select Type</option>
              <option>Full Time</option>
              <option>Part Time</option>
              <option>Contract</option>
            </select>
          </div>

          <div>
            <label>Work Location</label>
            <input type="text" placeholder="Enter work location" />
          </div>
        </div>
      </section>

      {/* Form Buttons */}
      <div className="form-actions">
        <button type="button" className="reset-btn">Reset</button>
        <button type="button" className="save-btn">Save Employee</button>
      </div>

      {/* Employee Table */}
      <section className="table-section">
        <h2>Employee List</h2>

        <table>
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>EMP001</td>
              <td>John Smith</td>
              <td>john@gmail.com</td>
              <td>IT</td>
              <td>Developer</td>
              <td>£45,000</td>
              <td>
                <button className="edit-btn">Edit</button>
                <button className="delete-btn">Delete</button>
              </td>
            </tr>

            <tr>
              <td>EMP002</td>
              <td>David Brown</td>
              <td>david@gmail.com</td>
              <td>HR</td>
              <td>Manager</td>
              <td>£40,000</td>
              <td>
                <button className="edit-btn">Edit</button>
                <button className="delete-btn">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

    </div>
  );
}

export default Employee;
