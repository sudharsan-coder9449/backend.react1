import { useNavigate } from "react-router-dom";

function Product() {
  const navigate = useNavigate();

  const product = {
    name: "Laptop",
    price: 50000
  };

  return (
    <div>
      <h2>Product Page</h2>

      <button
        onClick={() =>
          navigate("/details", { state: product })
        }
      >
        View Product
      </button>

      <button
        onClick={() =>
          navigate("/edit-product", { state: product })
        }
      >
        Edit Product
      </button>
    </div>
  );
}

export default Product;
