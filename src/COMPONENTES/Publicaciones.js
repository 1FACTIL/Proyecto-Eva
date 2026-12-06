
function Publicaciones() {

  const publicaciones = [
    {
      profesor: "Profesor de Programación",
      mensaje: "Recuerden entregar la actividad de JavaScript."
    },
    {
      profesor: "Profesor de Base de Datos",
      mensaje: "Ya está disponible el material de la semana."
    },
    {
      profesor: "Profesor de Redes",
      mensaje: "Revisen el contenido de la nueva clase."
    }
  ];

  return (
    <section className="publicaciones">

      <h2>Últimas publicaciones</h2>

      <div className="lista-publicaciones">

        {publicaciones.map((publicacion, index) => (

          <div className="publicacion" key={index}>

            <h3>{publicacion.profesor}</h3>

            <p>{publicacion.mensaje}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Publicaciones;
