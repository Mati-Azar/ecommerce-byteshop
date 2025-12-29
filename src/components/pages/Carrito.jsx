import { useContext, useState } from "react";
import { CarritoContext } from "../context/CartProvider";
import PopupCompra from "../modals/PopupCompra";

function Carrito() {
  const {
    carrito,
    totalCantidad,
    totalPrecio,
    eliminarProducto,
    vaciarCarrito,
  } = useContext(CarritoContext);

  const [datosComprador, setDatosComprador] = useState({
    nombre: "",
    email: "",
    telefono: "",
  });

  const handleChange = (e) => {
    setDatosComprador({
      ...datosComprador,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <div className="carrito-page">
        <h1 className="carrito-h1">Carrito de Compras</h1>

        {carrito.length === 0 ? (
          <p className="carrito-vacio">
            El carrito está vacío. Agregá productos para comprar 🛒
          </p>
        ) : (
          <div className="page_Carrito_Container">
            <div className="cards_list_container">
              {carrito.map((item) => (
                <article key={item.id} className="card_Carrito_Container">
                  <h2 className="carrito-h2">{item.name}</h2>
                  <img className="carrito-img" src={item.img} alt={item.name} />
                  <h4 className="carrito-h4-precio">Precio: $ {item.precio}</h4>
                  <h4 className="carrito-h4-cantidad">
                    Cantidad: {item.cantidad}
                  </h4>
                  <h4 className="carrito-h4-subtotal">
                    Subtotal: $ {item.precio * item.cantidad}
                  </h4>
                  <button
                    className="button boton-eliminar"
                    onClick={() => eliminarProducto(item.id)}
                  >
                    Eliminar Producto
                  </button>
                </article>
              ))}
            </div>
            <div className="resumen_compra_Container">
              <h2 className="resumen-h2">Resumen de la compra</h2>
              <h4 className="total-productos">
                Total de productos: {totalCantidad}
              </h4>
              <h4 className="total-pagar">Total a pagar: $ {totalPrecio}</h4>

              <div className="datos-comprador">
                <h4>Datos del comprador</h4>
                <input
                  className="input-comprador"
                  type="text"
                  name="nombre"
                  placeholder="Nombre completo"
                  value={datosComprador.nombre}
                  onChange={handleChange}
                  required
                />
                <input
                  className="input-comprador"
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={datosComprador.email}
                  onChange={handleChange}
                  required
                />
                <input
                  className="input-comprador telefono"
                  type="tel"
                  name="telefono"
                  placeholder="Teléfono"
                  value={datosComprador.telefono}
                  onChange={handleChange}
                />
              </div>
              <PopupCompra
                vaciarCarrito={vaciarCarrito}
                datosComprador={datosComprador}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Carrito;
