import { Route, Routes } from "react-router-dom";
import Footer from "./components/layouts/Footer";
import Header from "./components/layouts/Header";
import Home from "./components/pages/Home";
import Productos from "./components/pages/Productos";
import Contacto from "./components/pages/Contacto";
import ProductDetail from "./components/pages/ProductDetail";
import ProductCategory from "./components/pages/ProductCategory";
import Carrito from "./components/pages/Carrito";


function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:id" element={<ProductDetail/>} />
          <Route path="/productos/categorias/:categoria" element={<ProductCategory/>} />
          <Route path="/carrito" element={<Carrito/>} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
export default App;
