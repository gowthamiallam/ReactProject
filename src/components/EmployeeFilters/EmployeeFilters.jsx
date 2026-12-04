
import './EmployeeFilters.css';

function EmployeeFilters() {
  return (
    <div className="filters-section">

      <h2>Employee Filters</h2>

      <div className="filter-grid">

        <input
          type="text"
          placeholder="Search employee"
        />

        <select>
          <option>All Departments</option>
          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>
        </select>

        <button type="button">Search</button>

      </div>

    </div>
  );
}

export default EmployeeFilters;
