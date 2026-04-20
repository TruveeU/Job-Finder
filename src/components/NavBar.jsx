import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">

      <h2>Smart Job Tracker</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/applications">Applications</Link>
        <Link to="/add">Add Job</Link>
        <Link to="/analytics">Analytics</Link>
      </div>

    </div>
  );
}

export default Navbar;