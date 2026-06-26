import "../App.css";

export default function Header({ filter, setFilter, search, setSearch }) {
  return (
    <div className="header">
      <input type="text" placeholder="Buscar" />
    </div>
  );
}
