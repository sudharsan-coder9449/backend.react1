import React, { useRef } from "react";

function ChangeH1() {
  const headingRef = useRef();

  const changeText = () => {
    headingRef.current.innerText = "Text Changed using useRef ";
  };

  return (
    <>
    <div className="bg-black h-100 text-white flex items-center justify-center gap-5">     
    <h1 ref={headingRef}>Original Heading</h1>
    <button className="bg-white text-black p-2 rounded-2xl" onClick={changeText}>Change Text</button>
    </div>

    </>
  );
}

export default ChangeH1;
