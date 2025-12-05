function Button(props) {
  return (
    <button className="button">
      {props.carrito}
      {props.productos}
    </button>
  );
}

export default Button;
