import React, { useReducer } from "react";

const initialState = { count: 0 };

function counterReducer(state, action) {
  switch (action.type) {
    case "INC":
      return { count: state.count + 5 };
    case "DEC":
      return { count: state.count - 5 };
    case "RESET":
      return { count: 0 };
    default:
      return state;
  }
}

const CounterWithStep = () => {
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <div className="bg-purple-500 p-10 h-100 flex items-center justify-center flex-col gap-3" >
      <h2 className="bg-black text-white p-2 rounded">Counter: {state.count}</h2>

      <button className="bg-blue-600 text-white w-10 text-2xl rounded" onClick={() => dispatch({ type: "INC" })}>+5</button>
      <button className="bg-blue-600 text-white w-10 text-2xl rounded" onClick={() => dispatch({ type: "DEC" })} style={{ margin: "0 10px" }}>
        -5
      </button>
      <button className="bg-blue-600 text-white w-30 text-2xl p-1 rounded" onClick={() => dispatch({ type: "RESET" })}>Reset</button>
    </div>
  );
};

export default CounterWithStep;
