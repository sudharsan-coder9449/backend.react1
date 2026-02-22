import useFetchProducts from "./useFetchProducts";

const Products = () => {
  const { products, loading, error } = useFetchProducts(
    "https://dummyjson.com/products"
  );

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div>
      <h1 className="bg-black text text-white p-2 w-30  m-2 rounded">Products List</h1>
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>₹ {product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Products;
