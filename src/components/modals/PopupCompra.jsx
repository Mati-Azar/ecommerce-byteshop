import { useState, useContext } from "react";
import { CarritoContext } from "../context/CartProvider";
import { app } from "../../firebaseConfig";
import { getFirestore, collection, addDoc } from "firebase/firestore";

function PopupCompra({ datosComprador }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const { carrito, totalPrecio, vaciarCarrito } = useContext(CarritoContext);

  const handleConfirmarCompra = async () => {
    if (carrito.length === 0) return;
    if (
      !datosComprador.nombre ||
      !datosComprador.email ||
      !datosComprador.telefono
    ) {
      setIsOpen(true);
      setMensaje("⚠️ Completá todos los datos del comprador");
      return;
    }

    setIsOpen(true);
    setMensaje("⏳ Procesando compra...");

    try {
      const db = getFirestore(app);
      const ventasCollection = collection(db, "ventas");

      const orden = {
        comprador: datosComprador, 
        items: carrito.map((item) => ({
          id: item.id,
          name: item.name,
          precio: item.precio,
          cantidad: item.cantidad,
        })),
        total: totalPrecio,
        fecha: new Date(),
      };

      await addDoc(ventasCollection, orden);

      setMensaje("✅ Compra realizada con éxito ✅");

      setTimeout(() => {
        vaciarCarrito();
        setIsOpen(false);
      }, 3000);
    } catch (error) {
      setMensaje("❌ Error al procesar la compra");
    }
  };

  const handleCerrarPopup = () => {
    setIsOpen(false);
  };

  if (isOpen == false) {
    return (
      <div>
        <button className="button" onClick={handleConfirmarCompra}>
          Confirmar Compra
        </button>
      </div>
    );
  } else {
    return (
      <div>
        <button className="button" onClick={handleConfirmarCompra}>
          Confirmar Compra
        </button>

        <div className="popup" onClick={handleCerrarPopup}>
          <div className="popup__container">
            <p>{mensaje}</p>
          </div>
        </div>
      </div>
    );
  }
}

export default PopupCompra;
