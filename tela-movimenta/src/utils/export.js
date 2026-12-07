import { formatDateTime } from "./format";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const COLUMNS = [
  ["id", "Id"],
  ["dataEHora", "Data e hora"],
  ["movementType", "Movimentação"],
  ["material", "Material"],
  ["category", "Categoria"],
  ["includedQty", "Quantidade incluída"],
  ["usedQty", "Quantidade utilizada"],
  ["returnedQty", "Quantidade devolvida"],
  ["eventOrActivity", "Evento ou atividade"],
  ["responsibleEmail", "E-mail do responsável"],
  ["adminUser", "Administrador"],
];

function flatten(rows) {
  return rows.map((r) => ({ ...r, dataEHora: formatDateTime(r.createdAt) }));
}

function download(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function exportData(format, rows) {
  const data = flatten(rows);
  const keys = COLUMNS.map(([k]) => k);

  if (format === "JSON") {
    const json = data.map((r) => Object.fromEntries(keys.map((k) => [k, r[k]])));
    return download(JSON.stringify(json, null, 2), "material_movements.json", "application/json");
  }
  if (format === "CSV") {
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [COLUMNS.map(([, h]) => q(h)).join(","), ...data.map((r) => keys.map((k) => q(r[k])).join(","))].join("\n");
    return download("\uFEFF" + csv, "material_movements.csv", "text/csv;charset=utf-8");
  }
  const items = data
    .map((r) => `  <material-movement>\n${keys.map((k) => `    <${k}>${esc(r[k])}</${k}>`).join("\n")}\n  </material-movement>`)
    .join("\n");
  download(`<?xml version="1.0" encoding="UTF-8"?>\n<material-movements>\n${items}\n</material-movements>`, "material_movements.xml", "application/xml");
}
