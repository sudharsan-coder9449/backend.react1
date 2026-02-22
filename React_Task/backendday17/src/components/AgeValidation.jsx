import React, { useState } from "react";

function AgeValidation() {
  const [age, setAge] = useState("");
  const [result, setResult] = useState("");

  const checkAge = () => {
    if (age >= 18) {
      setResult("Eligible ✅");
    } else {
      setResult("Not Eligible ❌");
    }
  };

  return (
    <div>
      <h3>Age Validation</h3>
      <input type="number" onChange={(e) => setAge(e.target.value)} />
      <button onClick={checkAge}>Check</button>
      <p>{result}</p>
    </div>
  );
}

export default AgeValidation;
