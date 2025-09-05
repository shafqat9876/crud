import React, { createContext, useContext, useState, useEffect } from "react";

const CategoryContext = createContext();
export const useCategories = () => useContext(CategoryContext);

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("categories");
    if (stored) setCategories(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  const addCategory = (name) => setCategories([...categories, { id: Date.now(), name }]);
  const editCategory = (id, name) =>
    setCategories(categories.map(c => (c.id === id ? { ...c, name } : c)));
  const deleteCategory = (id) => setCategories(categories.filter(c => c.id !== id));

  return (
    <CategoryContext.Provider value={{ categories, addCategory, editCategory, deleteCategory }}>
      {children}
    </CategoryContext.Provider>
  );
};
