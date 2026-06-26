import "../App.css";

export default function Header({ filter, setFilter, search, setSearch }) {
  return (
    <header className="flex justify-between items-center p-2 bg-white shadow-sm mb-6 px-8">
      <h1 className="text-2xl font-bold text-black">LOJA FAKE</h1>

      <div className="flex gap-2">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar produtos"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-2 pr-8 border border-gray-300 rounded-xl w-64"
          />
          <span className="absolute right-2 top-2">🔍</span>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 border border-gray-300 rounded-xl"
        >
          <option value="">Todas Categorias</option>
          <option value="">Masculino</option>
          <option value="">Feminino</option>
        </select>
      </div>
    </header>
  );
}
