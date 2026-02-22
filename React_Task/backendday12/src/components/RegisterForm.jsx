import { useState } from "react";

function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-container">
      <h2>Register</h2>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="mobile" placeholder="Mobile" onChange={handleChange} />

      <p><b>Name:</b> {formData.name}</p>
      <p><b>Email:</b> {formData.email}</p>
      <p><b>Mobile:</b> {formData.mobile}</p>
    </div>
  );
}

export default RegisterForm;
