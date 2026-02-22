import { useEffect, useState } from "react";
import "./Products.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch("https://dummyjson.com/products/categories");
      const data = await res.json();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  // Filter products
  const filteredProducts =
    selectedCategory === "all" ? products: products.filter((product) => product.category === selectedCategory);

  if (loading) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="container">
      <h2 className="title">Products</h2>

      {/* Dropdown */}
      <select className="dropdown" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
        
        <option value="all">Select Category</option>
        {categories.map((cat) => (<option key={cat.slug} value={cat.slug}>{cat.name}</option>))}
      </select>

      {/* Products */}
      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <p className="empty-state">No products available in this category</p>) :
           (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.thumbnail}alt={product.title}className="product-image"/>

              <div className="product-info">
                <h4>{product.title}</h4>
                <p className="category">{product.category}</p>
                <p className="price">₹ {product.price}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Products;
