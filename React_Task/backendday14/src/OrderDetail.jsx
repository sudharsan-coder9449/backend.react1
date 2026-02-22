import { useLocation } from "react-router-dom";
import { useState } from "react";

function OrderDetails() {
  const { state } = useLocation();
  const [status, setStatus] = useState(state.status);

  return (
    <div>
      <h2>Order ID: {state.id}</h2>
      <p>Status: {status}</p>

      <button onClick={() => setStatus("Delivered")}>
        Change Status
      </button>
    </div>
  );
}

export default OrderDetails;
