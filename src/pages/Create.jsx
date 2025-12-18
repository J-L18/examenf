import { useNavigate } from "react-router-dom";
import { FormCreateProduct } from "../components/FormCreateProduct";

export function Create() {
  const navigate = useNavigate();

  const save = async (product) => {
    await fetch("http://localhost:3001/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    navigate("/");
  };

  return <FormCreateProduct onSubmit={save} />;
}
