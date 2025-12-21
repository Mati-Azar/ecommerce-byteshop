import Button from "../widgets/Button";
import notebook from "../../assets/images/notebook-portada.png";
import auris from "../../assets/images/auris-portada.png";
import parlante from "../../assets/images/parlante-portada.png";
import { Link } from "react-router-dom";
import ProductosDestacados from "../widgets/ProductosDestacados";


function Home() {
  return (
    <>    
      <div className="divContainer_Home">
        <div>
          <h1 className="h1-Home">Bienvenidos a ByteShop</h1>
          <h2 className="h2-Home">Tecnologia a tu alcance</h2>
          <Link to="/productos">
            <Button productos="Ver Productos" />
          </Link>
        </div>

        <img className="notebook-portada" src={notebook} alt="Imagen de Notebook" />
        <img className="auris-portada" src={auris} alt="Imagen de Auriculares" />
        <img
          className="parlante-portada"
          src={parlante}
          alt="Imagen de Parlantes"
        />
      </div>

      <h2>Productos Destacados</h2>
      <div className="divContainer_Productos">
        <ProductosDestacados />
      </div>
    </>
  );
}
export default Home;
