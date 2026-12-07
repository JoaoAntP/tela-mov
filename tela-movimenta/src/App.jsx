import { useMemo, useState } from "react";
import Topbar from "./components/Topbar";
import PageHeader from "./components/PageHeader";
import MovementsTable from "./components/MovementsTable";
import TableFooter from "./components/TableFooter";
import FiltersPanel from "./components/FiltersPanel";
import { INITIAL_MOVEMENTS, EMPTY_FILTERS } from "./data";
import { exportData } from "./utils/export";

const unique = (list, key) => [...new Set(list.map((m) => m[key]))].sort((a, b) => a.localeCompare(b, "PT-BR"));

export default function App() {
  const [movements] = useState(INITIAL_MOVEMENTS);
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [applied, setApplied] = useState(EMPTY_FILTERS);
  const [sortAsc, setSortAsc] = useState(false);

  const options = useMemo(
    () => ({
      materials: unique(movements, "material"),
      categories: unique(movements, "category"),
      activities: unique(movements, "eventOrActivity"),
      admins: unique(movements, "adminUser"),
    }),
    [movements]
  );

  const rows = useMemo(() => {
    const from = applied.from ? new Date(`${applied.from}T00:00:00`) : null;
    const to = applied.to ? new Date(`${applied.to}T23:59:59`) : null;
    const resp = applied.responsible.trim().toLowerCase();

    return movements
      .filter((m) => {
        if (applied.material && m.material !== applied.material) return false;
        if (applied.category && m.category !== applied.category) return false;
        if (applied.movementType && m.movementType !== applied.movementType) return false;
        if (applied.activity && m.eventOrActivity !== applied.activity) return false;
        if (resp && !m.responsibleEmail.toLowerCase().includes(resp)) return false;
        if (applied.adminUser && m.adminUser !== applied.adminUser) return false;
        const d = new Date(m.createdAt);
        if (from && d < from) return false;
        if (to && d > to) return false;
        return true;
      })
      .sort((a, b) => (sortAsc ? a.id - b.id : b.id - a.id));
  }, [movements, applied, sortAsc]);

  const clear = () => { setDraft(EMPTY_FILTERS); setApplied(EMPTY_FILTERS); };

  return (
    <div className="page">
      <Topbar />
      <PageHeader />
      <main className="content">
        <section className="main-col">
          <MovementsTable rows={rows} sortAsc={sortAsc} onToggleSort={() => setSortAsc((v) => !v)} />
          <TableFooter count={rows.length} onExport={(f) => exportData(f, rows)} />
        </section>
        <FiltersPanel draft={draft} setDraft={setDraft} options={options} onApply={() => setApplied({ ...draft })} onClear={clear} />
      </main>
      <footer className="page-footer">Powered by <a href="#" onClick={(e) => e.preventDefault()}>Active Admin</a> 3.5.2</footer>
    </div>
  );
}
