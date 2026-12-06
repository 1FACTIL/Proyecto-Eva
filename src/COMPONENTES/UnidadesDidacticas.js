
const unidades = [
  {
    titulo: "Seminario Sobre Creatividad e Innovación",
    docente: "",
    color: "#e2b83f",
    autonomia: true,
    modalidad: "Clase virtual grabada",
    horario: "Aprende a tu ritmo"
  },
  {
    titulo: "Desarrollo Profesional",
    docente: "Gaby Ramos",
    color: "#858653",
    modalidad: "Clase presencial",
    horario: "Lun 07:00 a. m. - 09:15 a. m.",
    aula: true
  },
  {
    titulo: "Investigación Ética y Responsabilidad Ciudadana",
    docente: "Giannina Hoyos",
    color: "#d13c70",
    modalidad: "Clase presencial",
    horario: "Mié 08:55 a. m. - 10:45 a. m.\nVie 09:15 a. m. - 10:48 a. m.",
    aula: true
  },
  {
    titulo: "Programación de Base de Datos",
    docente: "Carlos García",
    color: "#c77836",
    modalidad: "Clase presencial",
    horario: "Jue 07:00 a. m. - 10:23 a. m.",
    aula: true
  },
  {
    titulo: "Desarrollo de Interfaces 2",
    docente: "Enrique Stolar",
    color: "#89943d",
    modalidad: "Clase presencial",
    horario: "Lun 09:15 a. m. - 10:48 a. m.\nMié 07:00 a. m. - 08:50 a. m.",
    aula: true
  },
  {
    titulo: "Análisis y Diseño de Sistemas Orientados a Objetos",
    docente: "David Becerra",
    color: "#57923c",
    modalidad: "Clase presencial",
    horario: "Vie 07:00 a. m. - 09:15 a. m.",
    aula: true
  },
   {
    titulo: "Redes informaticas",
    docente: "Julio Garcia",
    color: "#212b1d",
    modalidad: "Clase presencial",
    horario: "Mar 07:00 a. m. - 09:15 a. m.",
    aula: true
  }
];
function UnidadesDidacticas({ onAbrirAula }) {

  return (
    <main className="unidades-page">

      <div className="unidades-grid">

        {unidades.map((unidad, index) => (
          <article className="unidad-card" key={index}>

            <div className="unidad-titulo">
              <span
                className="unidad-indicador"
                style={{ backgroundColor: unidad.color }}
              />

              <h2>{unidad.titulo}</h2>
            </div>

            {unidad.autonomia && (
              <span className="unidad-autonomia">
                Unidad didáctica de aprendizaje autónomo
              </span>
            )}

            {unidad.docente && (
              <p className="unidad-docente">
                Docente: {unidad.docente}
              </p>
            )}

            <div className="unidad-detalles">

              <div className="detalle">
                <span>♧</span>
                <p>
                  Desarrollo de Sistemas Front-end y Back-end - Eest
                </p>
              </div>

              <div className="detalle">
                <span>▤</span>
                <p>Tercer periodo académico</p>
              </div>

              <div className="detalle">
                <span>◎</span>
                <p>{unidad.modalidad}</p>
              </div>

              <div className="detalle">
                <span>▦</span>
                <p className="horario">{unidad.horario}</p>
              </div>

              {unidad.aula && (
                <div className="detalle">
                  <span>▣</span>
                  <p>AULA AMBVIRTUAL-BECAING01</p>
                </div>
              )}

            </div>

            <button
               className="unidad-boton"
               onClick={onAbrirAula}
>
               Ver mi unidad didáctica
            </button>

          </article>
        ))}

      </div>

    </main>
  );
}

export default UnidadesDidacticas;
