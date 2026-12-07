import MovementBadge from "./MovementBadge";
import { NA } from "../data";
import { formatDateTime } from "../utils/format";

// Links estáticos: ainda sem navegação/ação.
const stop = (e) => e.preventDefault();

export default function MovementsTable({ rows, sortAsc, onToggleSort }) {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>
              <button type="button" className="sort-btn" onClick={onToggleSort} aria-label="Ordenar por Id">
                <span className="sort-arrow">{sortAsc ? "▲" : "▼"}</span> Id
              </button>
            </th>
            <th>Data e hora</th>
            <th>Movimentação</th>
            <th>Material</th>
            <th>Categoria</th>
            <th>Quantidade incluída</th>
            <th>Quantidade utilizada</th>
            <th>Quantidade devolvida</th>
            <th>Evento ou atividade</th>
            <th>E-mail do responsável</th>
            <th>Administrador</th>
            <th aria-label="Ações"></th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={12} className="empty-state">Nenhuma Movementação Encontrado.</td></tr>
          ) : (
            rows.map((r) => (
              <tr key={r.id}>
                <td><a href="#" className="link" onClick={stop}>{r.id}</a></td>
                <td>{formatDateTime(r.createdAt)}</td>
                <td><MovementBadge type={r.movementType} /></td>
                <td><a href="#" className="link" onClick={stop}>{r.material}</a></td>
                <td>{r.category}</td>
                <td>{r.includedQty}</td>
                <td>{r.usedQty}</td>
                <td>{r.returnedQty}</td>
                <td>{r.eventOrActivity === NA ? NA : <a href="#" className="link" onClick={stop}>{r.eventOrActivity}</a>}</td>
                <td>{r.responsibleEmail}</td>
                <td>{r.adminUser}</td>
                <td><a href="#" className="link" onClick={stop}>Ver</a></td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
