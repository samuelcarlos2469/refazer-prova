import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import ProductContainer from "./components/ProductContainer";

function App() {
  return (
    <div>
      <Header></Header>
      <p class="font-bold underline">TESTE TESTE TESTE</p>
      <ProductContainer></ProductContainer>
    </div>
  );
}

export default App;
