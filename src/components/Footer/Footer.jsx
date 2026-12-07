import "./Footer.css";

function Footer() {
  return (
    <footer className="app-footer">
      <p>
        © {new Date().getFullYear()} EmployeeHub.
        All Rights Reserved.
      </p>

      <span>Employee Management System | Version 1.0</span>
    </footer>
  );
}

export default Footer;