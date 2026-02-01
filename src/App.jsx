import { useEffect, useState } from "react";
import { fetchProducts } from "./api/productApi";
import ProductTable from "./components/ProductTable";
import Filters from "./components/Filters";

function App() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    brand: "",
    category: "",
    rating: "",
    price: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleTitleEdit = (id, newTitle) => {
    setProducts(products.map(p =>
      p.id === id ? { ...p, title: newTitle } : p
    ));
  };

  const filteredProducts = products.filter(p =>
    (!filters.brand || p.brand === filters.brand) &&
    (!filters.category || p.category === filters.category) &&
    (!filters.rating || Math.floor(p.rating) === Number(filters.rating)) &&
    (!filters.price || p.price <= Number(filters.price))
  );

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <h2>Product Table</h2>

      <Filters
        products={filteredProducts}
        filters={filters}
        setFilters={setFilters}
      />

      {filteredProducts.length === 0 ? (
        <p>No results found</p>
      ) : (
        <ProductTable
          products={filteredProducts}
          onDelete={handleDelete}
          onEdit={handleTitleEdit}
        />
      )}

      <button onClick={() => setFilters({ brand:"", category:"", rating:"", price:"" })}>
        Reset Filters
      </button>
    </>
  );
}

export default App;

