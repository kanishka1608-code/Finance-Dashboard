import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#111827",
      color: "white",
      padding: "20px"
    }}>
      <h2>Zorvyn</h2>

      <div style={{
        marginTop: "30px",
        display: "flex",
        flexDirection: "column",
        gap: "15px"
      }}>
        <Link to="/" style={link}>Overview</Link>
        <Link to="/transactions" style={link}>Transactions</Link>
        <Link to="/insights" style={link}>Insights</Link>
        <Link to="/goals" style={link}>Goals</Link>
      </div>
    </div>
  );
}

const link = {
  color: "white",
  textDecoration: "none",
  padding: "10px",
  borderRadius: "8px"
};

export default Sidebar;