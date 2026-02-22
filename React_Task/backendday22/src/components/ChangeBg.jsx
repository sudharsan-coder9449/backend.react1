import React, { useRef } from "react";

function ChangeBg() {
  const divRef = useRef();

  const changeBg = () => {
    divRef.current.style.backgroundColor = "blue";
  };

  return (
    <>
      <div className="bg-green-400 h-100 flex items-center justify-center" ref={divRef}> Box </div>
      <button onClick={changeBg}>Change BG</button>
    </>
  );
}

export default ChangeBg;
