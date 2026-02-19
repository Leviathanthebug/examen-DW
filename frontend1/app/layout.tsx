"use client";

import { AuthProvider } from "../Provider/AuthProvider";
import { BudgetProvider } from "../Provider/BudgetProvider";
import { ExpenseProvider } from "../Provider/ExpenseProvider";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>
          <BudgetProvider>
            <ExpenseProvider>
              {children}
            </ExpenseProvider>
          </BudgetProvider>
        </AuthProvider>
      </body>
    </html>
  );
}