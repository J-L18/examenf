import { useEffect, useState } from "react";
import { FormCategory } from "../components/FormCategory";
import { TableCategories } from "../components/TableCategories";

export function Categories() {
  const [categories, setCategories] = useState([]);
  const [edit, setEdit] = useState(null);

  const loadCategories = async () => {
    const res = await fetch("http://localhost:3001/categorias");
    setCategories(await res.json());
  };

  useEffect(() => { loadCategories(); }, []);

  const saveCategory = async (category) => {
    if (edit) {
      await fetch(`http://localhost:3001/categorias/${edit.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...edit, nombre: category.nombre }),
      });
      setEdit(null);
    } else {
      await fetch("http://localhost:3001/categorias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(category),
      });
    }
    loadCategories();
  };

  const deleteCategory = async (id) => {
    if (!window.confirm("¿Eliminar esta categoría?")) return;
    await fetch(`http://localhost:3001/categorias/${id}`, { method: "DELETE" });
    setCategories(categories.filter(c => c.id !== id));
    if (edit?.id === id) setEdit(null);
  };

  return (
    <>
      <h2>Categorías</h2>
      <FormCategory onSave={saveCategory} categoryEdit={edit} />
      <TableCategories categories={categories} onEdit={setEdit} onDelete={deleteCategory} />
    </>
  );
}
