function Button(props) {
  return (
    <button className="button" onClick={props.onClick}>
      {props.verdetalles}
      {props.productos}
      {props.volverproductos} 
      {props.carrito}     
    </button>
  );
}

export default Button;
