import React, { useState } from "react";

const withShowHide = (WrappedComponent) => {
  return function () {
    const [show, setShow] = useState(true);

    return (
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setShow(!show)}>
          {show ? "Hide" : "Show"}
        </button>

        <div style={{ marginTop: "10px" }}>
          {show && <WrappedComponent />}
        </div>
      </div>
    );
  };
};

// Simple Components
const Text = () => <h3>Hello World</h3>;

const Box = () => (
  <div
    style={{
      width: "100px",
      height: "100px",
      backgroundColor: "blue",
    }}
  ></div>
);

// HOC Applied
const ShowHideText = withShowHide(Text);
const ShowHideBox = withShowHide(Box);

// Main App Component
export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Show / Hide using HOC</h2>

      <ShowHideText />
      <ShowHideBox />
    </div>
  );
}
