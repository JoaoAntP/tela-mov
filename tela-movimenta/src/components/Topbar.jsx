const LINKS = ["Painel Administrativo", "Admin Users", "Atividade", "Evento", "Gênero", "Inscrições", "Materiais", "Participante", "Produto", "Trilha de Atividade", "Usuário"];

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="brand">Sistema Inspira</span>
        <nav className="nav-links">
          {LINKS.map((l) => (
            <a key={l} href="#" className={l === "Materiais" ? "active" : ""} onClick={(e) => e.preventDefault()}>{l}</a>
          ))}
        </nav>
      </div>
      <div className="topbar-right">
        <span>saas@gmail.com</span>
        <a href="#" onClick={(e) => e.preventDefault()}>Sair</a>
      </div>
    </header>
  );
}
