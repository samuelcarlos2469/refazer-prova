import "../App.css";
import ProductCard from "./ProductCard.jsx";

export default function ProductContainer({ data }) {
  return (
    <div className="grid grid-cols-4 gap-2 p-2">
      {data.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
