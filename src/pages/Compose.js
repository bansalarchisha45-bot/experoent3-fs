const Compose = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user.role === "viewer") {
    return <h2>Access Denied ❌</h2>;
  }

  return (
    <div>
      <h1>Compose</h1>
      <p>Only Admin and Editor users can access this page.</p>

      <input placeholder="Title" /><br /><br />

      <textarea
        rows="6"
        cols="50"
        placeholder="Write content..."
      ></textarea><br /><br />

      <button>Publish</button>
    </div>
  );
};

export default Compose;