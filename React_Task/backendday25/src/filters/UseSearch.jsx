import { useState } from "react";
import useSearch from "./useSearch";

const Products = ({ products }) => {
  const [searchText, setSearchText] = useState("");

  const filteredProducts = useSearch(products, searchText);

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {filteredProducts.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default Products;
