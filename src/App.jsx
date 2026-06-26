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
    return <p>Carregando...</p>;
  }

  if (error) {
    return <p>Erro: {error}</p>;
  }

  return (
    <div>
      <Header
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
      ></Header>
      <p className="text-3xl font-bold underline">TESTE TESTE TESTE</p>
      <ProductContainer data={products}></ProductContainer>
    </div>
  );
}

export default App;
