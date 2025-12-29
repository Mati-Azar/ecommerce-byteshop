import Cards from "../ui/Cards";
import { useEffect, useState } from "react";
import PopupCatch from "../modals/PopupCatch";
import { app } from "../../firebaseConfig";
import { collection, getDocs, getFirestore } from "firebase/firestore";

function Productos() {
  const [products, setProducts] = useState([]);
  const [mostrarError, setmostrarError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const database = getFirestore(app);
        const productCollection = collection(database, "productos");
        const resultado = await getDocs(productCollection);

        const resultadoConFormato = resultado.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProducts(resultadoConFormato);
      } catch (error) {
        setmostrarError(true);
        setTimeout(() => {
          setmostrarError(false);
        }, 2000);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <PopupCatch
        isOpen={mostrarError}
        onClose={() => setmostrarError(false)}
      />
      <div className="divContainer_Productos">
        {products
          .filter((product) => product.destacado === true)
          .map((product) => (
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
