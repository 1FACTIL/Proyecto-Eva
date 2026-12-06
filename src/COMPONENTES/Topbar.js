
function Topbar() {
  return (
    <header className="topbar">

      <div className="buscador">
        <input
          type="text"
          placeholder="Buscar cursos..."
        />
      </div>

      <div className="perfil">
        <span>🔔</span>
        <span>👤 Estudiante</span>
      </div>

    </header>
  );
}

export default Topbar;
