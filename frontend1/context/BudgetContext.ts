import { createContext } from "react";

export interface BudgetContextType {
  budget: number;
  setBudget: (budget: number) => void;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export default BudgetContext;