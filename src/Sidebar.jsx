import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: "200px",
      height: "100vh",
      background: "#1e293b",
      color: "white",
      padding: "20px"
    }}>
      <h2>Zorvyn</h2>

      <div style={{ marginTop: "30px", display: "flex", flexDirection: "column", gap: "15px" }}>
        <Link to="/" style={linkStyle}>Overview</Link>
        <Link to="/transactions" style={linkStyle}>Transactions</Link>
        <Link to="/insights" style={linkStyle}>Insights</Link>
        <Link to="/goals" style={linkStyle}>Goals</Link>
      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "10px",
  borderRadius: "8px"
};

export default Sidebar;