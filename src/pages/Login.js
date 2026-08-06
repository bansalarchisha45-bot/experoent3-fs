import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    let user = null;

    // Demo Credentials (same as your screenshot)
    if (username === "admin" && password === "admin123") {
      user = { username: "admin", role: "admin" };
    } else if (username === "editor" && password === "editor123") {
      user = { username: "editor", role: "editor" };
    } else if (username === "viewer" && password === "viewer123") {
      user = { username: "viewer", role: "viewer" };
    } else {
      alert("Invalid Credentials ❌");
      return;
    }

    // Store user in localStorage
    localStorage.setItem("user", JSON.stringify(user));

    // Redirect to dashboard
    navigate("/analytics");
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleLogin} style={styles.box}>
        <h2>JWT Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Login
        </button>

        <hr />

        <p style={{ fontWeight: "bold" }}>Demo Credentials</p>
        <p>Admin : admin / admin123</p>
        <p>Editor : editor / editor123</p>
        <p>Viewer : viewer / viewer123</p>
      </form>
    </div>
  );
};

// 🎨 Simple Styling
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5",
  },
  box: {
    background: "#fff",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "300px",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    width: "100%",
    borderRadius: "5px",
    border: "none",
    background: "#333",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Login;