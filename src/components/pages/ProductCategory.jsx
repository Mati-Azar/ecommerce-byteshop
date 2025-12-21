import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ObtenerProductos } from "../api/productosApi";
import Cards from "../widgets/Cards";
import ProductNavigator from "../widgets/ProductNavigator";
import PopupCatch from "../widgets/PopupCatch";

function ProductCategory() {
  const { categoria } = useParams();
  const [productCategory, setProductCategory] = useState([]);
  const [mostrarError, setmostrarError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await ObtenerProductos();
        setProductCategory(data);
      } catch (error) {
        setmostrarError(true);
        setTimeout(() => {
          setmostrarError(false);
        }, 2000);
      }
    };

    fetchProduct();
  }, []);

  const productosFiltrados = productCategory.filter(
    (product) => product.categoria === categoria
  );

  return (
    <>
      <PopupCatch
        isOpen={mostrarError}
        onClose={() => setmostrarError(false)}
      />
      <h1 className="h1-productos">Productos</h1>
      <ProductNavigator />
      <div className="divContainer_Productos">
        {productosFiltrados.map((product) => (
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
export default ProductCategory;
