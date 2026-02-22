import React, { useReducer } from "react";

const initialState = {
  dark: false,
  fontSize: 16
};

function uiReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return { ...state, dark: !state.dark };
    case "INC_FONT":
      return { ...state, fontSize: state.fontSize + 2 };
    case "DEC_FONT":
      return { ...state, fontSize: state.fontSize - 2 };
    default:
      return state;
  }
}

const ThemeFontToggle = () => {
  const [state, dispatch] = useReducer(uiReducer, initialState);

  const styles = {backgroundColor: state.dark ? "#0f172a" : "#f8fafc",color: state.dark ? "#e5e7eb" : "#020617",fontSize: state.fontSize,padding: "30px",minHeight: "100vh",transition: "all 0.3s ease"};

  return (
    <div style={styles}>
      <h2>Theme & Font Size Controller</h2>

      <p>
        This text will change theme and font size dynamically 
      </p>

      <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
        Toggle Theme
      </button>

      <button onClick={() => dispatch({ type: "INC_FONT" })} style={{ margin: "0 10px" }}>
        A+
      </button>

      <button onClick={() => dispatch({ type: "DEC_FONT" })}>
        A-
      </button>

      <pre>{JSON.stringify(state, null, 2)}</pre>
    </div>
  );
};

export default ThemeFontToggle;
