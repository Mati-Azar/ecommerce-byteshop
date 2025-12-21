import { useNavigate, useLocation } from "react-router-dom";

function ProductNavigator() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    navigate(e.target.value);
  };

  return (
    <div className="container-select">
      <h2>Categorias</h2>
      <select
        className="container-select-option"
        onChange={handleChange}
        value={location.pathname}
      >
        <option value="/productos">Todos</option>
        <option value="/productos/categorias/electronica">Electrónica</option>
        <option value="/productos/categorias/audio">Audio</option>
        <option value="/productos/categorias/video">Video</option>
        <option value="/productos/categorias/tv">Tv</option>
        <option value="/productos/categorias/gaming">Gaming</option>
      </select>
    </div>
  );
}
export default ProductNavigator;
