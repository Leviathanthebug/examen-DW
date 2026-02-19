"use client";
import { useState, useEffect, ReactNode } from "react";
import ExpenseContext from "../context/ExpenseContext";
import { Gasto } from "@/types";
import { getGastos, crearGasto } from "@/utils/api";

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Gasto[]>([]);
  const [categories, setCategories] = useState<string[]>([
    "Comida",
    "Transporte",
    "Entretenimiento",
    "Ropa",
  ]);

  const loadExpenses = async () => {
    try {
      const data = await getGastos();
      setExpenses(data);
    } catch (error) {
      console.error("Error al cargar gastos:", error);
    }
  };

  const addExpense = async (gasto: Omit<Gasto, "idgasto">) => {
    try {
      await crearGasto(gasto);
      await loadExpenses();
    } catch (error) {
      console.error("Error al agregar gasto:", error);
    }
  };

  const addCategory = (category: string) => {
    if (category && !categories.includes(category)) {
      setCategories([...categories, category]);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  return (
    <ExpenseContext.Provider
      value={{ expenses, loadExpenses, addExpense, categories, addCategory }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};