import Cards from "../widgets/Cards";
import { useEffect, useState } from "react";
import ProductNavigator from "../widgets/ProductNavigator";
import PopupCatch from "../widgets/PopupCatch";
import { app } from "../../firebaseConfig";
import { collection, getDocs, getFirestore } from "firebase/firestore";

function Productos() {
  const [products, setProducts] = useState([]);
  const [mostrarError, setmostrarError] = useState(false);

  useEffect(() => {
    const database = getFirestore(app);
    const productCollection = collection(database, "productos");
    const consulta = getDocs(productCollection);

    consulta
      .then((resultado) => {
        const resultadoConFormato = resultado.docs.map((doc) => {
          return doc.data();
        });
        setProducts(resultadoConFormato);
      })
      .catch((error) => {
        setmostrarError(true);
        setTimeout(() => {
          setmostrarError(false);
        }, 2000);
      });
  }, []);

  return (
    <>
      <PopupCatch
        isOpen={mostrarError}
        onClose={() => setmostrarError(false)}
      />
      <h1 className="h1-productos">Listado de Productos</h1>
      <ProductNavigator />
      <div className="divContainer_Productos">
        {products.map((product) => (
          <Cards
            key={product.id}
            nombre={product.name}
            valor={product.precio}
            imagen={product.img}
            identificador={product.id}
          />
        ))}
      </div>
    </>
  );
}
export default Productos;
