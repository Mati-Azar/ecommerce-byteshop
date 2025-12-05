import ProductosDestacados from "../widgets/ProductosDestacados";
import notebook from "../../assets/images/notebook-philco.png";
import auris from "../../assets/images/auris-jbl.png";
import camara from "../../assets/images/camara-noblex.png";
import tv from "../../assets/images/tv-samsung.png";
import xbox from "../../assets/images/x-box.png";
import Cards from "../widgets/Cards";
import { useState } from "react";

function Productos() {
  const [products, setProducts] = useState([
    { id: 1, name: "Tablet Samsung", precio: 420000, img: notebook },
    { id: 2, name: "Auriculares JBL", precio: 62000, img: auris },
    { id: 3, name: "Camara Deportiva Noblex", precio: 142000, img: camara },
    { id: 4, name: "Smart Tv Samsung Qled 4k 65", precio: 2399000, img: tv },
    { id: 5, name: "Microsoft Xbox 360", precio: 450000, img: xbox },
  ]);

  return (
    <>
      <h1 className="h1-productos">Productos</h1>
      <div className="divContainer_Productos">
        {products.map((product) => (
          <Cards
            key={product.id}
            name={product.name}
            precio={product.precio}
            img={product.img}
          />
        ))}
        <ProductosDestacados />
      </div>
    </>
  );
}
export default Productos;
