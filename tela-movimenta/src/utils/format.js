export function formatDateTime(iso) {
  const d = new Date(iso);
  const date = d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  const time = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  return `${date}, ${time}`;
}
