"use client";
import { useEffect, useContext } from "react";
import AuthContext from "@/context/AuthContext";
import BudgetContext from "@/context/BudgetContext";
import ExpenseContext from "@/context/ExpenseContext";
import { useRouter } from "next/navigation";
import BudgetAlert from "@/components/BudgetAlert";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import CategoryManager from "@/components/CategoryManager";

export default function Dashboard() {
  const authContext = useContext(AuthContext);
  const budgetContext = useContext(BudgetContext);
  const expenseContext = useContext(ExpenseContext);
  const router = useRouter();

  if (!authContext || !budgetContext || !expenseContext) {
    throw new Error("Dashboard debe usarse dentro de todos los providers");
  }

  const { user } = authContext;
  const { budget, setBudget } = budgetContext;
  const { expenses } = expenseContext;

  useEffect(() => {
    if (!user) router.push("/");
  }, [user, router]);

  if (!user) return null;

  const totalGastos = expenses.reduce((acc, g) => acc + g.monto, 0);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Administrador de Gastos</h1>

      <section className="mb-8 p-4 bg-white rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Presupuesto Mensual</h2>
        <div className="flex gap-4 items-center">
          <input
            type="number"
            placeholder="Establecer presupuesto"
            value={budget || ""}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="border px-3 py-2 rounded w-64"
          />
          <span className="text-gray-600">Total gastado: ${totalGastos}</span>
        </div>
        <BudgetAlert />
      </section>

      <section className="mb-8 p-4 bg-white rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Categorías</h2>
        <CategoryManager />
      </section>

      <section className="mb-8 p-4 bg-white rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Registrar Gasto</h2>
        <ExpenseForm />
      </section>

      <section className="p-4 bg-white rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Historial de Gastos</h2>
        <ExpenseList />
      </section>
    </div>
  );
}