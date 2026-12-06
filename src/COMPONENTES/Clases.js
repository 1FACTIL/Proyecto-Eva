
function Clases() {

  const cursos = [
    "Desarrollo Web",
    "Base de Datos",
    "Programación",
    "Redes Informáticas"
  ];

  return (
    <section className="clases">

      <h2>Mis cursos</h2>

      <div className="lista-cursos">

        {cursos.map((curso, index) => (

          <div className="curso" key={index}>

            <h3>{curso}</h3>

            <p>Curso académico</p>

            <button>Ingresar al curso</button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Clases;
