import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import ProductContainer from "./components/ProductContainer";
import { getProducts } from "./services/api";

function App() {
  const [products, setProducts] = useState([]);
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
      <Header></Header>
      <p class="font-bold underline">TESTE TESTE TESTE</p>
      <ProductContainer></ProductContainer>
    </div>
  );
}

export default App;
