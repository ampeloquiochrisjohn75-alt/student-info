import { Link } from "react-router-dom";

function HeaderComponent() {
  return (
    <header className="navbar">
      <h2>🎓 Student Information System</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/students">Students</Link>
      </nav>
    </header>
  );
}

export default HeaderComponent;
