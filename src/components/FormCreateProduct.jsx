import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";

export function FormCreateProduct({ onSubmit, productEdit }) {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [imagen, setImagen] = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/categorias")
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  useEffect(() => {
    if (productEdit) {
      setNombre(productEdit.nombre);
      setPrecio(productEdit.precio);
      setCategoriaId(productEdit.categoriaId);
      setImagen(productEdit.imagen);
    }
  }, [productEdit]);

 const submit = (e) => {
  e.preventDefault();
  
  // Enviamos los datos limpios y con los tipos correctos
  onSubmit({ 
    nombre, 
    precio: Number(precio),      // Convertir a número
    categoriaId: Number(categoriaId), // Convertir a número si tus IDs son 1, 2, 3...
    imagen 
  });
  };
  return (
    <Form onSubmit={submit}>
      <Form.Control
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <Form.Control
        className="mt-2"
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />
      <Form.Select
        className="mt-2"
        value={categoriaId}
        onChange={(e) => setCategoriaId(e.target.value)}
      >
        <option value="">Seleccione categoría</option>
        {categories.map(c => (
          <option key={c.id} value={c.id}>{c.nombre}</option>
        ))}
      </Form.Select>
      <Form.Control
        className="mt-2"
        placeholder="Imagen URL"
        value={imagen}
        onChange={(e) => setImagen(e.target.value)}
      />
      <Button className="mt-3" type="submit">Guardar</Button>
    </Form>
  );
}
