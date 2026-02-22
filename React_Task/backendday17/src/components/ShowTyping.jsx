import React, { useState } from "react";

function ShowTyping() {
  const [text, setText] = useState("");

  return (
    <div>
      <h3>Show Typed Value</h3>
      <input  onChange={(e) => setText(e.target.value)}/>
      <p>{text}</p>
    </div>
  );
}
export default ShowTyping;
