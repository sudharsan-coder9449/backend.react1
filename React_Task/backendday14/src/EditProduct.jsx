import { useLocation } from "react-router-dom";
import { useState } from "react";

function EditProduct() {
  const { state } = useLocation();

  const [product, setProduct] = useState(state);

  return (
    <div>
      <input
        value={product.name}
        onChange={(e) =>
          setProduct({ ...product, name: e.target.value })
        }
      />

      <input
        value={product.price}
        onChange={(e) =>
          setProduct({ ...product, price: e.target.value })
        }
      />

      <p>
        Updated: {product.name} - ₹{product.price}
      </p>
    </div>
  );
}

export default EditProduct;
