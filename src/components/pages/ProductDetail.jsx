import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import PopupCarrito from "../modals/PopupCarrito";
import PopupCatch from "../modals/PopupCatch";
import { app } from "../../firebaseConfig";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import { useContext } from "react";
import { CarritoContext } from "../context/CartProvider";

function ProductDetail() {
  const { id } = useParams();
  const [productDetail, setProductDetail] = useState({});
  const [mostrarError, setmostrarError] = useState(false);
  const { agregarAlCarrito } = useContext(CarritoContext);

  const confirmarCantidad = (cantidad) => {
    agregarAlCarrito(productDetail, cantidad);
  };

  useEffect(() => {
    const traerUnicoProducto = async () => {
      try {
        const database = getFirestore(app);
        const productoUnico = doc(database, "productos", id);
        const resultado = await getDoc(productoUnico);

        setProductDetail({
          id: resultado.id,
          ...resultado.data(),
        });
      } catch (error) {
        setmostrarError(true);
        setTimeout(() => {
          setmostrarError(false);
        }, 2000);
      }
    };
    traerUnicoProducto();
  }, [id]);

  return (
    <>
      <PopupCatch
        isOpen={mostrarError}
        onClose={() => setmostrarError(false)}
      />
      <div className="divContainer_Center">
        <div className="divContainer_ProductDetail">
          <img
            src={productDetail.img}
            alt={productDetail.name}
            className="detail-img"
          />
          <h1 className="detail-h1">Detalle del Producto</h1>
          <h2 className="detail-h2">{productDetail.name}</h2>
          <h3 className="detail-h3-precio"> $ {productDetail.precio}</h3>
          <h4 className="detail-h4-descripcion">{productDetail.descripcion}</h4>
          <PopupCarrito
            className="detail-boton"
            nombreProducto={productDetail.name}
            convalidarCantidad={confirmarCantidad}
          />
        </div>
      </div>
    </>
  );
}
export default ProductDetail;
