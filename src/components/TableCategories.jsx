import { Table, Button } from "react-bootstrap";

export function TableCategories({ categories, onEdit, onDelete }) {
  const handleDelete = (id) => {
    if (window.confirm("¿Seguro que quieres eliminar esta categoría?")) {
      onDelete(id);
    }
  };

  return (
    <Table striped bordered hover className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {categories.length === 0 ? (
          <tr>
            <td colSpan={3} className="text-center">
              No hay categorías registradas
            </td>
          </tr>
        ) : (
          categories.map((cat, index) => (
            <tr key={cat.id}>
              <td>{index + 1}</td>
              <td>{cat.nombre}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => onEdit(cat)}
                >
                  Editar
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(cat.id)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
}
