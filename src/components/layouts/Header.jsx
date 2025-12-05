import { NavLink, Routes, Route } from "react-router-dom";
import logo from "../../assets/images/logo-tienda.png";

function Header() {
  return (
    <header className="header">
      <img className="logo-header" src={logo} alt="Logo Tienda ByteShope" />

      <Routes>
        <Route
          path="/productos"
          element={
            <input
              className="input-header"
              type="text"
              placeholder="Buscar Producto"
            />
          }
        />
      </Routes>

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
      </nav>
    </header>
  );
}
export default Header;
