import React, { useState } from "react";

function ButtonClickShow() {
  const [input, setInput] = useState("");
  const [show, setShow] = useState("");

  return (
    <div>
      <h3>Show On Button Click</h3>
      <input onChange={(e) => setInput(e.target.value)}/>
      <button  onClick={() => setShow(input)}>Show</button>
      <p>{show}</p>
    </div>
  );
}

export default ButtonClickShow;
