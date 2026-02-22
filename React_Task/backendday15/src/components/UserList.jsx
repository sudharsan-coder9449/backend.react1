import { useNavigate } from "react-router-dom";

function UserList() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>User List</h2>

      <button onClick={() => navigate("/User/1")}>
        Go to User 1
      </button>

      <button onClick={() => navigate("/User/2")}>
        Go to User 2 
      </button>
    </div>
  );
}

export default UserList;
