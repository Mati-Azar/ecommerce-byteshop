import carrito from "../../assets/images/carrito-compras.png";
import { useContext } from "react";
import { CarritoContext } from "../context/CartProvider";

function CartWidget() {
  const { totalCantidad } = useContext(CarritoContext);

  return (
    <>
      <img
        className="img-carrito"
        src={carrito}
        alt="Imagen carrito de compras"
      />
      <span>{totalCantidad}</span>
    </>
  );
}
export default CartWidget;
