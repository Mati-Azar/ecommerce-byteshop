import { useState, useEffect } from "react";
import InputContador from "../ui/InputContador";

function PopupCarrito(props) {
  const [isOpen, setIsOpen] = useState(false);
  const [cantidad, setCantidad] = useState(1);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setIsOpen(false);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleAbrirPopup = (value) => {
    setIsOpen(true);
    setCantidad(value);
    props.convalidarCantidad(value);
  };

  const handleCerrarPopup = () => {
    setIsOpen(false);
  };

  if (isOpen == false) {
    return (
      <div>
        <InputContador onConfirm={handleAbrirPopup} />
      </div>
    );
  } else {
    return (
      <div>
        <InputContador onConfirm={handleAbrirPopup} />
        <div className="popup" onClick={handleCerrarPopup}>
          <div className="popup__container">
            <p>
              <b>- {props.nombreProducto}</b>
              <br />
              <b> - Cantidad: {cantidad} </b> <br />✅ Añadido/s con exito a tu
              carrito de compras 🛒
            </p>
          </div>
        </div>
      </div>
    );
  }
}

export default PopupCarrito;
