"use client";
import { useState, useContext } from "react";
import ExpenseContext from "@/context/ExpenseContext";

export default function CategoryManager() {
  const context = useContext(ExpenseContext);
  
  if (!context) {
    throw new Error("CategoryManager debe usarse dentro de ExpenseProvider");
  }

  const { categories, addCategory } = context;
  const [newCategory, setNewCategory] = useState("");

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      addCategory(newCategory.trim());
      setNewCategory("");
    }
  };

  return (
    <div>
      <h3 className="font-semibold mb-2">Categorías personalizadas</h3>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="Nueva categoría"
          className="border px-3 py-2 rounded flex-1"
        />
        <button
          onClick={handleAddCategory}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Añadir
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <span key={cat} className="bg-gray-200 px-3 py-1 rounded-full text-sm">
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
}