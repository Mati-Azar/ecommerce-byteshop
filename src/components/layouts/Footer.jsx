import mediosDePago from "../../assets/images/medios-de-pago.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer>
      <p className="parrafo-footer">
        <b>Copyriht 2025</b> - Todos los derechos reservados - <b>ByteShop</b>
      </p>
      <p className="parrafo-footer">
        Envios a todo el pais - Aceptamos todos los medios de pago
      </p>
      <img
        className="img-mediosDePago"
        src={mediosDePago}
        alt="Imagen de medios de pago"
      />
      <Link to="/contacto" className="link-to-contacto">
        <p>Contacto</p>
      </Link>
    </footer>
  );
}
export default Footer;
