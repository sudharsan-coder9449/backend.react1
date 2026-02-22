import React, { useRef } from "react";

function GetPText() {
  const pRef = useRef();

  const showText = () => {
    alert(pRef.current.innerText);
  };

  return (
    <>
    <div className="bg-amber-400 h-100 flex items-center justify-center flex-col">
      <p className="" ref={pRef}>Hello useRef </p>
      <button className="bg-black text text-white m-2 p-2 rounded-2xl" onClick={showText}>Show Text</button>
    </div>
    </>
  );
}

export default GetPText;
