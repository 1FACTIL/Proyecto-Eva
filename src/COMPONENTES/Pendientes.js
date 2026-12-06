
function Pendientes() {

  const tareas = [
    "Actividad de programación",
    "Trabajo de base de datos",
    "Práctica de redes"
  ];

  return (
    <section className="pendientes">

      <h2>Actividades pendientes</h2>

      <div className="lista-pendientes">

        {tareas.map((tarea, index) => (

          <div className="tarea" key={index}>

            <p>📝 {tarea}</p>

            <span>Pendiente</span>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Pendientes;
