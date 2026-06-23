import ProductCard from "./components/ProductCard";

function App() {
  const products = [
    {
      id: 1,
      name: "무선 키보드",
      price: 39000,
      brand: "EZTECH",
    },
    {
      id: 2,
      name: "무선 마우스",
      price: 29000,
      brand: "EZTECH",
    },
    {
      id: 3,
      name: "모니터",
      price: 199000,
      brand: "EZTECH",
    },
  ];

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} name={product.name} price={product.price} brand={product.brand} />
      ))}
    </div>
  );
}

export default App;
