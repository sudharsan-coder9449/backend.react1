import { FaUser, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        <div className="flex items-center border mb-3 p-2 rounded">
          <FaUser className="mr-2 text-gray-500" />
          <input
            type="text"
            placeholder="Username"
            className="outline-none w-full"
          />
        </div>

        <div className="flex items-center border mb-4 p-2 rounded">
          <FaLock className="mr-2 text-gray-500" />
          <input
            type="password"
            placeholder="Password"
            className="outline-none w-full"
          />
        </div>

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Login
        </button>

        <p className="text-sm mt-3 text-center">
          No account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
