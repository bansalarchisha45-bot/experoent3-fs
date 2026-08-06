import { Link, useNavigate } from "react-router-dom";

const Layout = ({ children }) => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* Sidebar */}
      <div style={{
        width: "220px",
        background: "#eee",
        padding: "20px"
      }}>
        <h3>Dashboard</h3>
        <p>User: {user?.username}</p>
        <p>Role: {user?.role}</p>

        <hr />

        <Link to="/analytics">Analytics</Link><br />
        <Link to="/compose">Compose</Link><br />
        <Link to="/calendar">Calendar</Link><br /><br />

        <button onClick={logout}>Logout</button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px" }}>
        {children}
      </div>
    </div>
  );
};

export default Layout;
