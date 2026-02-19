"use client";
import { useState, useContext } from "react";
import ExpenseContext from "@/context/ExpenseContext";

export default function ExpenseForm() {
  const context = useContext(ExpenseContext);
  
  if (!context) {
    throw new Error("ExpenseForm debe usarse dentro de ExpenseProvider");
  }

  const { categories, addExpense } = context;
  const [monto, setMonto] = useState("");
  const [categoria, setCategoria] = useState(categories[0] || "");
  const [fecha, setFecha] = useState(new Date().toISOString().split("T")[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!monto || !categoria || !fecha) return;

    addExpense({
      categoria,
      monto: parseFloat(monto),
      fecha,
    });

    setMonto("");
    setFecha(new Date().toISOString().split("T")[0]);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block mb-1">Monto</label>
        <input
          type="number"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block mb-1">Categoría</label>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block mb-1">Fecha</label>
        <input
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        />
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Agregar Gasto
      </button>
    </form>
  );
}