"use client";
import { useContext } from "react";
import ExpenseContext from "@/context/ExpenseContext";

export default function ExpenseList() {
  const context = useContext(ExpenseContext);
  
  if (!context) {
    throw new Error("ExpenseList debe usarse dentro de ExpenseProvider");
  }

  const { expenses } = context;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border">
        <thead>
          <tr className="bg-gray-200">
            <th className="px-4 py-2 border">Categoría</th>
            <th className="px-4 py-2 border">Monto</th>
            <th className="px-4 py-2 border">Fecha</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((gasto) => (
            <tr key={gasto.idgasto}>
              <td className="px-4 py-2 border">{gasto.categoria}</td>
              <td className="px-4 py-2 border">${gasto.monto}</td>
              <td className="px-4 py-2 border">{gasto.fecha}</td>
            </tr>
          ))}
          {expenses.length === 0 && (
            <tr>
              <td colSpan={3} className="px-4 py-2 border text-center">
                No hay gastos registrados
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}