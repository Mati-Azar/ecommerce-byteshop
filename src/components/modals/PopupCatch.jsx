function PopupCatch({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="popup" onClick={onClose}>
      <div className="popup__container">
        <p>⚠️ Error al cargar productos de base de datos ⚠️</p>
      </div>
    </div>
  );
}

export default PopupCatch;
