import Cards from "../ui/Cards";
import { useEffect, useState } from "react";
import ProductNavigator from "../navigation/ProductNavigator";
import PopupCatch from "../modals/PopupCatch";
import { app } from "../../firebaseConfig";
import { collection, getDocs, getFirestore } from "firebase/firestore";

function Productos() {
  const [products, setProducts] = useState([]);
  const [mostrarError, setmostrarError] = useState(false);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const traerProductos = async () => {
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

    traerProductos();
  }, []);

  const productosFiltrados = products.filter((product) =>
    product.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <PopupCatch
        isOpen={mostrarError}
        onClose={() => setmostrarError(false)}
      />
      <h1 className="h1-productos">Listado de Productos</h1>
      <div className="container-inputCategoria">
        <ProductNavigator />
        <input 
          type="text"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="input-busqueda-productos"
        />
      </div>

      <div className="divContainer_Productos">
        {productosFiltrados.map((product) => (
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
