import "./Header.css";

function Header() {
  return (
    <header className="app-header">
      <div className="header-left">
        <h2>EmployeeHub</h2>
        <span>Employee Management System</span>
      </div>

      {/* <nav className="header-nav">
        <a href="/">Dashboard</a>
        <a href="/employees">Employees</a>
        <a href="/departments">Departments</a>
        <a href="/reports">Reports</a>
      </nav> */}

      <div className="header-right">
        <span>Gowthami Allam</span>
        <div className="profile-icon">A</div>
      </div>
    </header>
  );
}

export default Header;