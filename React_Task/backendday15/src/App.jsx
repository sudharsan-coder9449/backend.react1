import { Routes, Route, Link } from "react-router-dom";
import UserList from "./components/UserList";
import UserDetails from "./components/UserDetails";
import Profile from "./components/Profile";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <center>
    <div>
      <nav>
        <Link to="/">Users</Link> |{" "}
        <Link to="/profile">Profile</Link>
      </nav>

      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/user/:id" element={<UserDetails />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
    </center>
  );
}

export default App;
