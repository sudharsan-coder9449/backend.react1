import React from "react";

function EvenNumberList() {
  const numbers = [1, 2, 3, 4, 5, 6];

  return (
    <div>
      <h3>Even Numbers</h3>
      <ul>
        {numbers
          .filter((n) => n % 2 === 0)
          .map((n) => (
            <li key={n}>{n}</li>
          ))}
      </ul>
    </div>
  );
}

export default EvenNumberList;
