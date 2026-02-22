import { useState } from "react";
import UsernameForm from "./components/UsernameForm";
import LoginValidation from "./components/LoginValidation";
import RegisterForm from "./components/RegisterForm";
import AdminLogin from "./components/AdminLogin";
import MultiStepForm from "./components/MultiStepForm";
import SignupForm from "./components/SignupForm";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
    {/* Dark / Light Toggle */}
      <button
        className="toggle-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "Light" : "Dark"}
      </button>

      
        <h1>React form with my own project</h1>

        {/* Uncomment one at a time */}
        <UsernameForm />
        { <LoginValidation /> }
        { <RegisterForm /> }
        { <AdminLogin /> }
        { <MultiStepForm /> }
        { <SignupForm /> }
      
    </div>
  );
}

export default App;
