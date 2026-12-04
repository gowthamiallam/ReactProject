
import './EmployeeForm.css';

function EmployeeForm() {
  return (
    <div className="employee-form">

      <form>

        {/* Section 1 */}
        <section className="form-section">
          <h2>1. Personal Information</h2>

          <div className="form-grid">
            <div>
              <label>First Name</label>
              <input type="text" placeholder="First Name" />
            </div>

            <div>
              <label>Last Name</label>
              <input type="text" placeholder="Last Name" />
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

        {/* Section 2 */}
        <section className="form-section">
          <h2>2. Contact Information</h2>

          <div className="form-grid">
            <div>
              <label>Email</label>
              <input type="email" placeholder="Email" />
            </div>

            <div>
              <label>Phone Number</label>
              <input type="tel" placeholder="Phone Number" />
            </div>

            <div>
              <label>Address</label>
              <input type="text" placeholder="Address" />
            </div>

            <div>
              <label>City</label>
              <input type="text" placeholder="City" />
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="form-section">
          <h2>3. Employment Information</h2>

          <div className="form-grid">
            <div>
              <label>Employee ID</label>
              <input type="text" placeholder="Employee ID" />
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
              <input type="text" placeholder="Designation" />
            </div>

            <div>
              <label>Joining Date</label>
              <input type="date" />
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="form-section">
          <h2>4. Salary Information</h2>

          <div className="form-grid">
            <div>
              <label>Basic Salary</label>
              <input type="number" placeholder="Basic Salary" />
            </div>

            <div>
              <label>Allowance</label>
              <input type="number" placeholder="Allowance" />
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
              <input type="text" placeholder="Work Location" />
            </div>
          </div>
        </section>

        <div className="form-actions">
          <button type="reset" className="reset-btn">
            Reset
          </button>

          <button type="submit" className="save-btn">
            Save Employee
          </button>
        </div>

      </form>

    </div>
  );
}

export default EmployeeForm;
