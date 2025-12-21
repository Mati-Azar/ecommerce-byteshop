import { Link } from "react-router-dom";

function Cards(props) {
  return (
    <div className="cards">
      <img src={props.imagen} alt={props.nombre} className="product-img" />
      <h2>{props.nombre}</h2>
      <h3 className="h3-precio">$ {props.valor}</h3>
      <Link className="button link-detail " to={`/productos/${props.identificador}`}>
        Ver mas detalles
      </Link>
    </div>
  );
}
export default Cards;
