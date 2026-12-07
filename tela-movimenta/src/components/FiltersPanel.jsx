import { MOVEMENT_TYPES } from "../data";

function SelectField({ id, label, value, onChange, items }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={onChange}>
        <option value=""></option>
        {items.map((i) => <option key={i} value={i}>{i}</option>)}
      </select>
    </div>
  );
}

export default function FiltersPanel({ draft, setDraft, options, onApply, onClear }) {
  const set = (key) => (e) => setDraft((p) => ({ ...p, [key]: e.target.value }));

  return (
    <aside className="filters">
      <h3>Filtros</h3>
      <form onSubmit={(e) => { e.preventDefault(); onApply(); }}>
        <SelectField id="f-material" label="Material" value={draft.material} onChange={set("material")} items={options.materials} />
        <SelectField id="f-category" label="Categoria" value={draft.category} onChange={set("category")} items={options.categories} />
        <SelectField id="f-type" label="Tipo de Movimentação" value={draft.movementType} onChange={set("movementType")} items={MOVEMENT_TYPES} />
        <SelectField id="f-activity" label="Evento ou Atividade" value={draft.activity} onChange={set("activity")} items={options.activities} />
        <div className="field">
          <label htmlFor="f-responsible">E-mail do responsável</label>
          <input id="f-responsible" type="text" value={draft.responsible} onChange={set("responsible")} />
        </div>
        <SelectField id="f-admin" label="Admin" value={draft.adminUser} onChange={set("adminUser")} items={options.admins} />
        <div className="field">
          <label>Criado por</label>
          <div className="date-range">
            <input type="date" aria-label="A partir de" value={draft.from} onChange={set("from")} />
            <input type="date" aria-label="Até" value={draft.to} onChange={set("to")} />
          </div>
        </div>
        <div className="actions">
          <button type="submit" className="btn btn-dark">Filtrar</button>
          <button type="button" className="btn btn-light" onClick={onClear}>Limpar Filtros</button>
        </div>
      </form>
    </aside>
  );
}
