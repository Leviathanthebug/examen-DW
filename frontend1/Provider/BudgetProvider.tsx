"use client";
import { useState, ReactNode } from "react";
import BudgetContext from "../context/BudgetContext";

export const BudgetProvider = ({ children }: { children: ReactNode }) => {
  const [budget, setBudget] = useState<number>(0);

  return (
    <BudgetContext.Provider value={{ budget, setBudget }}>
      {children}
    </BudgetContext.Provider>
  );
};