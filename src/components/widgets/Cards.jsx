import Button from "./Button";

function Cards(product) {
  return (
    <div className="cards">
      <img src={product.img} alt={product.name} className="product-img" />
      <h2>{product.name}</h2>
      <h3>Precio: $ {product.precio}</h3>
      <Button carrito="Agregar al carrito" />
    </div>
  );
}
export default Cards;
