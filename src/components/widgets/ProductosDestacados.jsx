import { useState } from "react";
import iphone from "../../assets/images/iphone.png";
import smartwatch from "../../assets/images/smart-watch.png";
import joystick from "../../assets/images/joystick.png";
import Cards from "./Cards";

function ProductosDestacados() {
  const [products, setProducts] = useState([
    { id: 1, name: "Iphone 17 Pro", precio: 2799000, img: iphone },
    { id: 2, name: "SmartWatch", precio: 75000, img: smartwatch },
    { id: 3, name: "Joystick Sony Ps5", precio: 150000, img: joystick },
  ]);

  return (
    <>
      {products.map((product) => (
        <Cards
          key={product.id}
          name={product.name}
          precio={product.precio}
          img={product.img}
        />
      ))}
    </>
  );
}
export default ProductosDestacados;
