import { useLocation } from "react-router-dom";

function Profile() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);

  const name = params.get("name") || "Sudharsan";
  const age = params.get("age") || 21;

  return (
    <h2>
      Name: {name} | Age: {age}
    </h2>
  );
}

export default Profile;
