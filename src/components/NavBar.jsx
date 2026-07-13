import { Link } from 'react-router-dom';

function NavBar() {
  const navStyle = {
    display: "flex",
    gap: "15px",
    background: "#ccc",
    padding: "10px 20px",
    listStyle: "none"
  };

  return (
    <nav>
      <ul style={navStyle}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
export default NavBar;