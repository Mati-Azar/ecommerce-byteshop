import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ObtenerUnicoProducto } from "../api/productosApi";
import PopupCarrito from "../widgets/PopupCarrito";
import PopupCatch from "../widgets/PopupCatch";

function ProductDetail() {
  const { id } = useParams();
  const [productDetail, setProductDetail] = useState({});
  const [mostrarError, setmostrarError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await ObtenerUnicoProducto(id);
        setProductDetail(data);
      } catch (error) {
        setmostrarError(true);
        setTimeout(() => {
          setmostrarError(false);
        }, 2000);
      }
    };

    fetchProduct();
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
          <PopupCarrito className="detail-boton" nombreProducto={productDetail.name}  />
        </div>
      </div>
    </>
  );
}
export default ProductDetail;
