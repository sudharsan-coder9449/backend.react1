import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import "../App.css";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Welcome, {user.name} </h2>

        <button className="btn btn-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
