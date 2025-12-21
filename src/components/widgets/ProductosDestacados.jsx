import { ObtenerProductos } from "../api/productosApi";
import Cards from "../widgets/Cards";
import { useEffect, useState } from "react";
import PopupCatch from "../widgets/PopupCatch";

function Productos() {
  const [products, setProducts] = useState([]);
  const [mostrarError, setmostrarError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await ObtenerProductos();
        setProducts(data);
      } catch (error) {
        setmostrarError(true);
        setTimeout(() => {
          setmostrarError(false);
        }, 2000);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <PopupCatch
        isOpen={mostrarError}
        onClose={() => setmostrarError(false)}
      />
      <div className="divContainer_Productos">
        {products
          .filter((product) => product.destacado === true)
          .map((product) => (
            <Cards
              key={product.id}
              nombre={product.name}
              valor={product.precio}
              imagen={product.img}
              identificador={product.id}
            />
          ))}
      </div>
    </>
  );
}
export default Productos;
