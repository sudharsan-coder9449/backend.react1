import React, { useReducer } from "react";

const initialState = {name: "",email: "", password: ""};

function formReducer(state, action) {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    case "SET_PASSWORD":
      return { ...state, password: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

const InputFieldManager = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  return (
    <div className="bg-black text-white flex items-center justify-center flex-col gap-3 p-10" >
      <h2 className="bg-amber-400 p-2 rounded " >Form (useReducer)</h2>

      <input type="text" placeholder="Name" value={state.name} onChange={(e) => dispatch({ type: "SET_NAME", payload: e.target.value })}/>
      <br /><br />

      <input type="email" placeholder="Email" value={state.email} onChange={(e) => dispatch({ type: "SET_EMAIL", payload: e.target.value })}/>
      <br /><br />

      <input type="password" placeholder="Password" value={state.password} onChange={(e) => dispatch({ type: "SET_PASSWORD", payload: e.target.value })}/>
      <br /><br />

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>

      <pre>{JSON.stringify(state, null, 2)}</pre>
    </div>
  );
};

export default InputFieldManager;
