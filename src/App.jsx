import { Route, Routes } from "react-router-dom";
import Footer from "./components/layouts/Footer";
import Header from "./components/layouts/Header";
import Home from "./components/pages/Home";
import Productos from "./components/pages/Productos";
import Contacto from "./components/pages/Contacto";

function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos/>} />
          <Route path="/contacto" element={<Contacto/>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
export default App;
