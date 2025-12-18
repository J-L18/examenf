import { Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export function TableProducts({ products, categories, onDelete }) {
  const navigate = useNavigate();
  const catName = (id) => categories.find(c => c.id === id)?.nombre || "Sin categoría";

  const handleDelete = (id) => {
    if (window.confirm("¿Eliminar este producto?")) {
      onDelete(id);
    }
  };

  return (
    <Table bordered className="mt-3">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Categoría</th>
          <th>Imagen</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {products.map(p => (
          <tr key={p.id}>
            <td>{p.nombre}</td>
            <td>S/ {Number(p.precio).toFixed(2)}</td>
            <td>{catName(p.categoriaId)}</td>
            <td><img src={p.imagen} width={50} alt={p.nombre} /></td>
            <td>
              <Button size="sm" onClick={() => navigate(`/edit/${p.id}`)}>Editar</Button>{" "}
              <Button size="sm" variant="danger" onClick={() => handleDelete(p.id)}>Eliminar</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
