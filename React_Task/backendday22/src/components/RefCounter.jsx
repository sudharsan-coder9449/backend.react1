import React, { useRef } from "react";

function RefCounter() {
  const countRef = useRef(0);
  const displayRef = useRef();

  const increment = () => {
    countRef.current += 1;
    displayRef.current.innerText = countRef.current;
  };

  return (
    <>
    <div className="bg-green-400 h-100 flex items-center justify-center gap-4">
      <h2 className="bg-amber-400 rounded-2xl p-2 w-25 text-white" ref={displayRef}>0</h2>
      <button className="bg-red-400 p-2 m-4 rounded-2xl text-white" onClick={increment}>Click Me</button>
    </div>
    </>
  );
}

export default RefCounter;
