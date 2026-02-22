import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Register</h2>

        <div className="flex items-center border mb-3 p-2 rounded">
          <FaUser className="mr-2" />
          <input placeholder="Username" className="w-full outline-none" />
        </div>

        <div className="flex items-center border mb-3 p-2 rounded">
          <FaEnvelope className="mr-2" />
          <input placeholder="Email" className="w-full outline-none" />
        </div>

        <div className="flex items-center border mb-4 p-2 rounded">
          <FaLock className="mr-2" />
          <input
            type="password"
            placeholder="Password"
            className="w-full outline-none"
          />
        </div>

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Register
        </button>

        <p
          className="text-sm mt-3 text-center text-blue-600 cursor-pointer"
          onClick={() => navigate("/login")}
        >
          Back to Login
        </p>
      </div>
    </div>
  );
}

export default Register;
