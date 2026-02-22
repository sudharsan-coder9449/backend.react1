import { useLocation } from "react-router-dom";

function Dashboard() {
  const location = useLocation();

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Name: {location.state?.name}</p>
      <p>Role: {location.state?.role}</p>
    </div>
  );
}

export default Dashboard;
