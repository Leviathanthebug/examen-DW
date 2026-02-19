import { Gasto } from "@/types";

const API_URL = "http://localhost:5000/gasto";

export const getGastos = async (): Promise<Gasto[]> => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error al obtener gastos");
  return res.json();
};

export const crearGasto = async (
  gasto: Omit<Gasto, "idgasto">
): Promise<void> => {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gasto),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Error ${res.status}: ${text}`);
    }
  } catch (error) {
    console.error("Error al crear gasto:", error);
    throw error; 
  }
};
