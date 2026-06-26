import "../App.css";
//emojis adquirdos no site https://emojidb.org/ pesquisando por star, cart, heart

export default function ProductCard({ product }) {
  return (
    <div className="flex flex-col items-center p-4 border rounded-xl border-gray-200 bg-white h-full gap-2">
      <img src={product.image} alt={product.title} className="w-48 h-48" />

      <h3 className="font-bold text-center text-gray-600">{product.title}</h3>

      <div className="text-xs text-gray-500 font-bold">
        ⭐ {product.rating.rate} ({product.rating.count})
      </div>

      <p className="text-green-600 font-bold text-xl">R$ {product.price}</p>

      <div className="flex gap-2 w-full">
        <button className="flex-1 bg-orange-300 text-white p-2 rounded-lg text-sm font-bold hover:bg-orange-500">
          Adicionar ao carrinho 🛒
        </button>
        <button className="border border-red-500 p-2 rounded-lg text-sm hover:bg-red-600">
          ❤️
        </button>
      </div>
    </div>
  );
}
