import { useContext, useState } from "react";
import { AuthContext } from "./AuthContext";
import "../App.css";

const Login = () => {
  const [name, setName] = useState("");
  const { login } = useContext(AuthContext);

  const handleLogin = () => {
    if (name.trim() !== "") {
      login(name);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Login</h2>

        <input
          type="text"
          className="input"
          placeholder="Enter username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
