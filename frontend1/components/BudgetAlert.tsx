"use client";
import { useContext } from "react";
import BudgetContext from "@/context/BudgetContext";
import ExpenseContext from "@/context/ExpenseContext";

export default function BudgetAlert() {
  const budgetContext = useContext(BudgetContext);
  const expenseContext = useContext(ExpenseContext);

  if (!budgetContext || !expenseContext) {
    throw new Error("Error de contexto");
  }

  const { budget } = budgetContext;
  const { expenses } = expenseContext;

  if (!budget || budget === 0) return null;

  const totalGastos = expenses.reduce((acc, g) => {
    const montoNum = Number(g.monto); 
    return acc + (isNaN(montoNum) ? 0 : montoNum);
  }, 0);

  const porcentaje = (totalGastos / budget) * 100;

  if (porcentaje >= 100) {
    return (
      <div className="mt-4 p-3 bg-red-200 border border-red-400 text-red-700 rounded">
        Has superado el límite del presupuesto, debes ajustar gastos
      </div>
    );
  } else if (porcentaje >= 80) {
    return (
      <div className="mt-4 p-3 bg-yellow-200 border border-yellow-400 text-yellow-700 rounded">
        Has alcanzado el {Math.round(porcentaje)}% de tu presupuesto
      </div>
    );
  }

  return (
    <div className="mt-4 p-3 bg-green-200 text-green-700 rounded">
     has gastado el {Math.round(porcentaje)}% de tu presupuesto.
    </div>
  );
}