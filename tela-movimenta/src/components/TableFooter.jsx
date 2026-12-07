export default function TableFooter({ count, onExport }) {
  return (
    <div className="table-footer">
      <div className="export-bar">
        <span>Baixar:</span>
        {["CSV", "XML", "JSON"].map((f) => (
          <button key={f} type="button" className="link-btn" onClick={() => onExport(f)}>{f}</button>
        ))}
      </div>
      <div className="count-info">
        Exibindo todos(as) os(as) <strong>{count}</strong> Movimentações de Material
      </div>
    </div>
  );
}
