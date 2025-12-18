import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FormCreateProduct } from "../components/FormCreateProduct";

export function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/productos/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  const update = async (data) => {
    await fetch(`http://localhost:3001/productos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate("/");
  };

  return product && <FormCreateProduct onSubmit={update} productEdit={product} />;
}

