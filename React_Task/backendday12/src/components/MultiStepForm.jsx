import { useState } from "react";

function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: "",
    email: "",
    mobile: "",
    age: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-container">
      <h2>Step {step}</h2>

      {step === 1 && (
        <>
          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <button onClick={() => setStep(2)}>Next</button>
        </>
      )}

      {step === 2 && (
        <>
          <input name="mobile" placeholder="Mobile" onChange={handleChange} />
          <input name="age" placeholder="Age" onChange={handleChange} />
          <button onClick={() => setStep(1)}>Previous</button>
          <button onClick={() => alert(JSON.stringify(data))}>Submit</button>
        </>
      )}
    </div>
  );
}

export default MultiStepForm;
