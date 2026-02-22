import { useContext } from "react";
import { CounterContext } from "./CounterContext2";

const Display = () => {
  const { count } = useContext(CounterContext);

  return (
    <h2>Count Value: {count}</h2>
  );
};

export default Display;
