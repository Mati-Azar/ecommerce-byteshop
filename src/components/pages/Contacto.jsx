import notebookContacto from "../../assets/images/notebook-contacto.png";

function Contacto() {
  return (
    <>
      <h1 className="h1-Contacto">Contacto</h1>

      <div className="divContainer_Contacto">

        <div className="card-FormularioContacto">
          <h2 className="h2-Contacto">
            Completa el siguiente formulario <br />y nos comunicaremos a la
            brevedad:
          </h2>
          <form className="formulario">
            <input
              className="input-contacto"
              type="text"
              placeholder="Escribe tu nombre"
            />
            <input
              className="input-contacto"
              type="email"
              placeholder="Ingresa tu email"
            />
            <input
              className="input-consulta"
              type="text"
              placeholder="Consulta breve"
            />
            <input
              className="input-contacto boton-enviar"
              type="submit"
              value="Enviar"
            />
          </form>
        </div>

        <div className="card-datosDeContacto">
          <h3>Datos de Contacto</h3>
          <ul>
            <li>
              <b>DIRECCION:</b> Arturo Marasso 220, Chilecito LR
            </li>
            <li>
              <b>EMAIL</b> byte-shop@gmail.com
            </li>
            <li>
              <b>TEL:</b> 3825-404024
            </li>
          </ul>
          <img
            src={notebookContacto}
            alt="Imagen Notebook"
            className="notebook-contacto"
          />
        </div>
      </div>
    </>
  );
}
export default Contacto;
