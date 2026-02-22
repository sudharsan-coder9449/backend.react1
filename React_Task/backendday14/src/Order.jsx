import { useNavigate } from "react-router-dom";

function Order() {
  const navigate = useNavigate();

  const order = {
    id: 101,
    status: "Pending"
  };

  return (
    <button
      onClick={() =>
        navigate("/order-details", { state: order })
      }
    >
      View Order
    </button>
  );
}

export default Order;
