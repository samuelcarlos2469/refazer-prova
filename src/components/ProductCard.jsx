import "../App.css";

export default function ProductCard({ product }) {
  return (
    <div className="flex flex-col align-items-center p-4 border rounded-xl">
      <img src={product.image} alt={product.title} className="w-48 h-48" />

      <h3 className="font-bold text-center">{product.title}</h3>

      <p className="text-green-600 font-bold text-lg">R$ {product.price}</p>
    </div>
  );
}
