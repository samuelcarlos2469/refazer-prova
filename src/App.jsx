import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import ProductContainer from "./components/ProductContainer";
import { getProducts } from "./services/api";

function App() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("Todas");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl font-bold text-white-600">
        Carregando...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl font-bold text-red-600">
        Erro: {error}
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
      />
      <ProductContainer data={products} search={search} filter={filter} />
    </div>
  );
}

export default App;
