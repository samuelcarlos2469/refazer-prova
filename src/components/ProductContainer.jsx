import "../App.css";
import ProductCard from "./ProductCard.jsx";

export default function ProductContainer({ data, search, filter }) {
  const filteredProducts = data.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter =
      filter === "Todas" || filter === "" || product.category === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="grid grid-cols-4 gap-2 p-2">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
