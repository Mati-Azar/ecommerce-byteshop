import { NavLink, Routes, Route } from "react-router-dom";
import logo from "../../assets/images/logo-tienda.png";
import carrito from "../../assets/images/carrito-compras.png";

function Header() {
  return (
    <header className="header">
      <img className="logo-header" src={logo} alt="Logo Tienda ByteShope" />

      <nav>
        <NavLink className="nav-link" to="/">
          Home
        </NavLink>
        <NavLink className="nav-link" to="/productos">
          Productos
        </NavLink>
        <NavLink className="nav-link" to="/contacto">
          Contacto
        </NavLink>
        <NavLink className="nav-link" to="/carrito">
          <img
            className="img-carrito"
            src={carrito}
            alt="Imagen Carrito de Compras"
          />
        </NavLink>
      </nav>
    </header>
  );
}
export default Header;
