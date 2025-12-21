import { useState } from "react";

function InputContador({ onConfirm }) {
  const [value, setValue] = useState(1);

  const handleChange = (e) => {
    const inputValue = parseInt(e.target.value);
    setValue(isNaN(inputValue) ? 1 : inputValue);
  };

  const handleClick = () => {
    onConfirm(value);
  };

  return (
    <div className="contadorContainer">
      <p className="contadorParrafo">Cantidad</p>
      <input
        type="number"
        max={10}
        min={1}
        value={value}
        onChange={handleChange}
        className="inputContador"
      />
      <input
        type="button"
        className="button"
        value="Agregar al carrito"
        onClick={handleClick}
      />
    </div>
  );
}

export default InputContador;
