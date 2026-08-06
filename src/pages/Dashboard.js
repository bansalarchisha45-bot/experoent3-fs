const Dashboard = () => {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(atob(token)) : null;

  return (
    <div>
      <h2>Dashboard</h2>
      {user && <p>Welcome {user.email}</p>}
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;