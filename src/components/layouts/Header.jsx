import { NavLink } from "react-router-dom";
import logo from "../../assets/images/logo-tienda.png";
import CartWidget from "../ui/CartWidget";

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
          <CartWidget />
        </NavLink>
      </nav>
    </header>
  );
}
export default Header;
