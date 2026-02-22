import React, { useEffect, useRef } from "react";

function FocusInput() {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return  <input  ref={inputRef} placeholder="Auto focused" />;
}

export default FocusInput;
