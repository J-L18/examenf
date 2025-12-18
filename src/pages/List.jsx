import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { TableProducts } from '../components/TableProducts';

export function List() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const loadProducts = async () => {
    const data = await fetch('http://localhost:3001/productos').then(res => res.json());
    setProducts(data);
  };

  const loadCategories = async () => {
    const data = await fetch('http://localhost:3001/categorias').then(res => res.json());
    setCategories(data);
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    await fetch(`http://localhost:3001/productos/${id}`, { method: "DELETE" });
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <>
      <h1>Listado de Productos</h1>
      <Link to={'/create'}><Button variant='primary'>Registrar Producto</Button></Link>
      {products.length > 0 ? (
        <TableProducts products={products} categories={categories} onDelete={handleDelete} />
      ) : (
        <h2>No hay productos</h2>
      )}
    </>
  );
}
