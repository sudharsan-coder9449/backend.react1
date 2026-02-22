import React, { useState } from "react";

function OddNumberCheck() {
  const [num, setNum] = useState("");
  const [msg, setMsg] = useState("");

  const check = () => {
    if (num % 2 === 0) {
      setMsg("Even Number");
    } else {
      setMsg("This is not an Even Number");
    }
  };

  return (
    <div>
      <h3>Odd / Even Check</h3>
      <input type="number" onChange={(e) => setNum(e.target.value)} />
      <button onClick={check}>Check</button>
      <p>{msg}</p>
    </div>
  );
}

export default OddNumberCheck;
