export const NA = "Não informado";
export const MOVEMENT_TYPES = ["ENTRADA", "RESERVA", "DEVOLUÇÃO"];

export const INITIAL_MOVEMENTS = [
  { id: 4, createdAt: "2026-11-28T11:31:00", movementType: "ENTRADA", material: "Tinta Aquarela", category: "Tinta", includedQty: 0, usedQty: 0, returnedQty: 0, eventOrActivity: NA, responsibleEmail: "saas@gmail.com", adminUser: "saas@gmail.com" },
  { id: 3, createdAt: "2026-11-10T20:43:00", movementType: "DEVOLUÇÃO", material: "Lapis Faber Castel", category: "Lapis", includedQty: 0, usedQty: 0, returnedQty: 4, eventOrActivity: "Atividade 3", responsibleEmail: NA, adminUser: "saas@gmail.com" },
  { id: 2, createdAt: "2026-11-10T10:24:00", movementType: "RESERVA", material: "Lapis Faber Castel", category: "Lapis", includedQty: 4, usedQty: 0, returnedQty: 0, eventOrActivity: "Atividade 3", responsibleEmail: NA, adminUser: "saas@gmail.com" },
  { id: 1, createdAt: "2026-11-10T09:09:00", movementType: "ENTRADA", material: "Lapis Faber Castel", category: "Lapis", includedQty: 0, usedQty: 0, returnedQty: 0, eventOrActivity: NA, responsibleEmail: NA, adminUser: "saas@gmail.com" },
];

export const EMPTY_FILTERS = {
  material: "",
  category: "",
  movementType: "",
  activity: "",
  responsible: "",
  adminUser: "",
  from: "",
  to: "",
};
