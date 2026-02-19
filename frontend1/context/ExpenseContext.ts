import { createContext } from "react";
import { Gasto } from "@/types";

export interface ExpenseContextType {
  expenses: Gasto[];
  loadExpenses: () => Promise<void>;
  addExpense: (gasto: Omit<Gasto, "idgasto">) => Promise<void>;
  categories: string[];
  addCategory: (category: string) => void;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export default ExpenseContext;