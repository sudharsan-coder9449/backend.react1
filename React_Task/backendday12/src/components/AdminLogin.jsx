import { useState } from "react";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "123456") {
      setIsLoggedIn(true);
    } else {
      setError("Invalid Credentials");
    }
  };

  if (isLoggedIn) {
    return (
      <div className="form-container">
        <h2 className="success">Welcome Admin </h2>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Admin Login</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button>Login</button>
      </form>

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default AdminLogin;
