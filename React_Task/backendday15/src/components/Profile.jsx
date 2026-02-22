import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Profile Page</h2>

      <button
        onClick={() =>
          navigate("/dashboard", {
            state: {
              name: "Sudharsan",
              role: "Frontend Developer",
            },
          })
        }
      >
        Go Dashboard
      </button>
    </div>
  );
}

export default Profile;
