import { useContext } from "react";
import { CounterContext } from "./CounterContext2";

const Increment = () => {
  const { count, setCount } = useContext(CounterContext);

  return (
    <div>
      <button  onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};

export default Increment;
