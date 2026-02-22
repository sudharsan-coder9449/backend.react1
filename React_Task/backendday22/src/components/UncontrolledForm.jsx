import React, { useRef } from "react";

function UncontrolledForm() {
  const nameRef = useRef();
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Name: ${nameRef.current.value}\nEmail: ${emailRef.current.value}`
    );
  };

  return (
    <div className="bg-green-400 h-100 flex items-center justify-center">
    <form onSubmit={handleSubmit}>
      <input  className="text text-2xl m-2" ref={nameRef} placeholder="Name" />
      <br />
      <input className="text text-2xl m-2" ref={emailRef} placeholder="Email" />
      <br />
      <button className="bg-blue-400 p-2 m-2 rounded-2xl" type="submit">Submit</button>
    </form>
    </div>
  );
}

export default UncontrolledForm;
