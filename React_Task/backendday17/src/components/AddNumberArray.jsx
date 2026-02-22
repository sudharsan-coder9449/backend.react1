import React, { useState } from "react";

function AddNumberArray() {
  const [num, setNum] = useState("");
  const [list, setList] = useState([]);

  const add = () => {
    setList([...list, num]);
    setNum("");
  };

  return (
    <div>
      <h3>Add Number to Array</h3>
      <input value={num} onChange={(e) => setNum(e.target.value)} />
      <button onClick={add}>Add</button>

      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default AddNumberArray;
