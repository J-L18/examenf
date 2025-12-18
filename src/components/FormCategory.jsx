import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";

export function FormCategory({ onSave, categoryEdit }) {
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    if (categoryEdit) setNombre(categoryEdit.nombre);
  }, [categoryEdit]);

  const submit = (e) => {
    e.preventDefault();
    onSave({ nombre });
    setNombre("");
  };

  return (
    <Form onSubmit={submit}>
      <Form.Control
        placeholder="Nombre categoría"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <Button className="mt-2" type="submit">
        {categoryEdit ? "Actualizar" : "Guardar"}
      </Button>
    </Form>
  );
}
