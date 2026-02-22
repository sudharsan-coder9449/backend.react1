import { Routes, Route } from "react-router-dom";

import Product from "./Product";
import ProductDetails from "./ProductDetails";
import Profile from "./Profile";
import ThemePage from "./ThemePage";
import Order from "./Order";
import OrderDetails from "./OrderDetails";
import EditProduct from "./EditProduct";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Product />} />
      <Route path="/details" element={<ProductDetails />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/theme" element={<ThemePage />} />
      <Route path="/order" element={<Order />} />
      <Route path="/order-details" element={<OrderDetails />} />
      <Route path="/edit-product" element={<EditProduct />} />
    </Routes>
  );
}

export default App;
