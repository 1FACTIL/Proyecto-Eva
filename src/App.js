
import { useState, useEffect } from "react";
import UnidadesDidacticas from "./COMPONENTES/UnidadesDidacticas";
import "./App.css";

function App() {
  const [pagina, setPagina] = useState("inicio");

  const [modoOscuro, setModoOscuro] = useState(() => {
    return localStorage.getItem("eva-tema") === "oscuro";
  });

  const cambiarTema = () => {
    setModoOscuro((actual) => {
      const nuevoTema = !actual;
      localStorage.setItem("eva-tema", nuevoTema ? "oscuro" : "claro");
      return nuevoTema;
    });
  };

  const [pestanaAula, setPestanaAula] = useState("Clases");
  const [contenidoAula, setContenidoAula] = useState("Presentación");

  // ===================== ASISTENCIAS =====================
  const [asistencias, setAsistencias] = useState({});

  // EFECTO FLASH DE PANTALLA
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    if (!flash) return;

    const temporizador = setTimeout(() => {
      setFlash(null);
    }, 450);

    return () => clearTimeout(temporizador);
  }, [flash]);

  const alumnosCompletos = [
    "Aguirre Maguina, Jorge Luis",
    "Baltazar Vilela, Dayra Milenka",
    "Casariega Velasquez, Yari Liz",
    "Castillo Minchola, Santiago Andre",
    "Chancafé Ruiz, Marcelo Duban",
    "Chavez Lopez, Juan Rodrigo",
    "Diaz Herrera, Raymund Augusto",
    "Diaz Jimenez, Alvaro Axel",
    "Fabian Cisneros, Jhoan Fabricio",
    "Hernandez Arroyo, Alonso Mateo",
    "Jimenez Chapoñan, Angela Esthefania",
    "Yhordan Yaja Chanpi",
    "Sebastian Tito Bautista"
  ];

  const diasCompletos = [
    "LUN 09.11.26",
    "MIÉ 11.11.26",
    "MIÉ 18.11.26",
    "LUN 23.11.26",
    "MIÉ 25.11.26",
    "LUN 30.11.26",
    "MIÉ 02.12.26",
    "LUN 07.12.26",
    "LUN 14.12.26"
  ];

  const coloresEstado = [
    "asistencia-verde",
    "asistencia-amarillo",
    "asistencia-rojo"
  ];

  const cambiarAsistencia = (alumno, dia) => {
    const clave = `${alumno}-${dia}`;
    const nuevoEstado = ((asistencias[clave] ?? 0) + 1) % 3;

    setAsistencias((actuales) => ({
      ...actuales,
      [clave]: nuevoEstado
    }));

    // Activa el flash con el color del nuevo estado
    setFlash({
      color: coloresEstado[nuevoEstado],
      id: Date.now() + Math.random()
    });
  };

  const obtenerEstado = (alumno, dia) => {
    return asistencias[`${alumno}-${dia}`] ?? 0;
  };

  // ICONOS DE LOS TRES ESTADOS
  const iconoAsistencia = (estado) => {
    return (
      <svg
        className="asistencia-icono"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="24" cy="24" r="19" />

        {/* PRESENTE: VISTO */}
        {estado === 0 && (
          <path d="M14 24L21 31L35 16" />
        )}

        {/* TARDANZA: RELOJ */}
        {estado === 1 && (
          <>
            <path d="M24 13V24L31 29" />
          </>
        )}

        {/* AUSENTE: X */}
        {estado === 2 && (
          <>
            <path d="M17 17L31 31" />
            <path d="M31 17L17 31" />
          </>
        )}
      </svg>
    );
  };

  // ======================================================

  const notaEPD = 17;
  const pesoEPD = 0.40;
  const pesoEFD = 0.60;
  const notaAprobatoria = 13;

  const puntosNecesarios =
    (notaAprobatoria - notaEPD * pesoEPD) / pesoEFD;

  const notaMinimaFinal = Math.ceil(puntosNecesarios);

  const contenidos = [
    "Presentación",
    "Bloque 1",
    "Evaluación Parcial",
    "Bloque 2",
    "Evaluación Final",
    "Bibliografía",
    "Sustitutorio"
  ];

  const abrirAula = () => {
    setPagina("aula");
    setPestanaAula("Clases");
    setContenidoAula("Presentación");
  };

  const volverUnidades = () => {
    setPagina("unidades");
  };

  return (
    <div className={`eva-app ${modoOscuro ? "dark-mode" : ""}`}>

      {/* FLASH DE PANTALLA COMPLETA */}
      {flash && (
        <div
          key={flash.id}
          className={`pantalla-flash ${flash.color}`}
        />
      )}

      {/* MENU LATERAL */}
      <aside className="sidebar">
        <div className="eva-logo">
          <span>E</span>
          <span>V</span>
          <span>A</span>
        </div>

        <nav className="sidebar-menu">
          <div
            className={`menu-item ${pagina === "inicio" ? "active" : ""}`}
            onClick={() => setPagina("inicio")}
          >
            <span>⌂</span> Inicio
          </div>

          <div
            className={`menu-item ${
              pagina === "unidades" || pagina === "aula" ? "active" : ""
            }`}
            onClick={() => setPagina("unidades")}
          >
            <span>▣</span> Mis unidades didácticas
            <span className="arrow">⌃</span>
          </div>

          {pagina === "aula" && (
            <div className="aula-sidebar-submenu">
              <div className="aula-course-title">
                <span>▰</span>
                <div>Desarrollo de Sistemas Front-end y Back-end - Eest</div>
                <span>⌃</span>
              </div>

              <div className="aula-course-units">
                {[
                  "Seminario Sobre Creatividad e Innovación",
                  "Desarrollo Profesional",
                  "Investigación Ética y Responsabilidad Ciudadana",
                  "Programación de Base de Datos",
                  "Desarrollo de Interfaces 2",
                  "Análisis y Diseño de Sistemas Orientados a Objetos",
                  "Redes Informáticas"
                ].map((unidad, index) => (
                  <div
                    key={index}
                    className={`aula-sidebar-unit ${
                      unidad === "Desarrollo de Interfaces 2" ? "current" : ""
                    }`}
                    onClick={() => {
                      if (unidad !== "Desarrollo de Interfaces 2") {
                        setPagina("unidades");
                      }
                    }}
                  >
                    <span className={`unit-color color-${index}`}></span>
                    <span>{unidad}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="menu-item"><span>▤</span> Biblioteca</div>
          <div className="menu-item"><span>♙</span> Pagos</div>
          <div className="menu-item"><span>▧</span> Trámites <span className="arrow">⌄</span></div>
          <div className="menu-item"><span>▱</span> Empleabilidad <span className="arrow">⌄</span></div>
          <div className="menu-item"><span>⊞</span> Beneficios <span className="arrow">⌄</span></div>
          <div className="menu-item"><span>▣</span> Guía del estudiante <span className="arrow">⌄</span></div>
          <div className="menu-item"><span>▤</span> Encuestas</div>

          {/* BOTÓN ASISTENCIA */}
          <div
            className={`menu-item asistencia-btn ${
              pagina === "aula" && pestanaAula === "Asistencias" ? "active" : ""
            }`}
            onClick={() => {
              setPagina("aula");
              setPestanaAula("Asistencias");
            }}
          >
            Asistencia
          </div>
        </nav>

        <button className="sidebar-collapse">⇤</button>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <div className="main-layout">
        <header className="topbar">
          <h1>
            {pagina === "inicio"
              ? "Inicio"
              : pagina === "unidades"
              ? "Mis unidades didácticas"
              : "Desarrollo de Interfaces 2"}
          </h1>

          <div className="topbar-right">
            <button className="top-icon">ⓘ</button>
            <button className="top-icon notification">♧<span></span></button>
            <button className="top-icon">✉</button>

            <button
              className="top-icon theme-toggle"
              onClick={cambiarTema}
              title={modoOscuro ? "Activar modo claro" : "Activar modo oscuro"}
            >
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <circle className="eye-icon-ring" cx="32" cy="32" r="27" />
                <path
                  className="eye-icon-shape"
                  d="M10 32s8-14 22-14 22 14 22 14-8 14-22 14S10 32 10 32Z"
                />
                <circle className="eye-icon-pupil" cx="32" cy="32" r="7" />
              </svg>
            </button>

            <div className="profile">
              <div className="profile-avatar">👨🏻‍🎓</div>
              <span>Fabricio Cisneros</span>
              <span>⌄</span>
            </div>
          </div>
        </header>

        {/* PÁGINAS */}
        {pagina === "aula" ? (
          <div className="aula-page">
            <div className="aula-breadcrumb">
              <span onClick={volverUnidades}>Mis unidades didácticas</span>
              <b>›</b>
              <span onClick={volverUnidades}>Desarrollo de Sistemas Front-end y Back-end - Eest</span>
              <b>›</b>
              <span>Desarrollo de Interfaces 2</span>
              <b>›</b>
              <strong>{pestanaAula}</strong>
            </div>

            <section className="aula-progress">
              <button className="aula-back" onClick={volverUnidades}>←</button>
              <div className="progress-content">
                <h3>Actualmente estás en la semana 11 de 12</h3>
                <div className="progress-line">
                  <div className="progress-fill"></div>
                </div>
              </div>
              <span className="progress-percent">92%</span>
            </section>

            <section className="aula-container">
              <nav className="aula-tabs">
                {["Clases", "Notas", "Asistencias", "Contactos", "Información"].map((item) => (
                  <button
                    key={item}
                    className={`aula-tab ${pestanaAula === item ? "selected" : ""}`}
                    onClick={() => setPestanaAula(item)}
                  >
                    {item}
                  </button>
                ))}
              </nav>

              {/* ========== SECCIÓN CLASES ========== */}
              {pestanaAula === "Clases" ? (
                <div className="aula-class-content">
                  <div className="fullscreen-link">
                    <button
                      onClick={() => {
                        const aula = document.querySelector(".aula-container");
                        if (document.fullscreenElement) {
                          document.exitFullscreen();
                        } else {
                          aula?.requestFullscreen?.();
                        }
                      }}
                    >
                      Ver pantalla completa ⛶
                    </button>
                  </div>

                  <nav className="content-tabs">
                    {contenidos.map((item) => (
                      <button
                        key={item}
                        className={`content-tab ${contenidoAula === item ? "active" : ""}`}
                        onClick={() => setContenidoAula(item)}
                      >
                        {item}
                        {(item === "Bloque 1" || item === "Bloque 2") && (
                          <span className="content-arrow">⌄</span>
                        )}
                      </button>
                    ))}
                  </nav>

                  <div className="aula-description">
                    {contenidoAula === "Presentación" ? (
                      <>
                        <h3>¿En qué consiste la unidad didáctica?</h3>
                        <p>
                          En la era de la transformación digital, donde la interacción entre las personas y la tecnología define el éxito de productos y servicios, el dominio de técnicas avanzadas para el diseño y desarrollo de interfaces funcionales es esencial en el campo del desarrollo de software. Por ello, la presente unidad didáctica tiene como propósito formar a los estudiantes en la creación de interfaces de usuario avanzadas para aplicaciones web y móviles, integrando principios de diseño de interacción y optimizando la experiencia de usuario (UX).
                        </p>
                        <p>
                          Desde el enfoque teórico-práctico, los estudiantes aprenderán técnicas avanzadas de diseño de interacción, el uso de frameworks y bibliotecas modernas, seguido de la optimización de la experiencia del usuario (UX) y la implementación de prototipos funcionales.
                        </p>
                      </>
                    ) : (
                      <div className="aula-placeholder">
                        <h3>{contenidoAula}</h3>
                        <p>Contenido de {contenidoAula} de Desarrollo de Interfaces 2.</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : pestanaAula === "Notas" ? (

                /* ========== SECCIÓN NOTAS ========== */
                <div className="notas-page">
                  <div className="notas-grid">
                    <section className="notas-chart-card">
                      <div className="notas-chart">
                        <div className="notas-y-labels">
                          {[20, 15, 10, 5, 0].map((n) => (
                            <span key={n}>{n}</span>
                          ))}
                        </div>
                        <div className="notas-plot">
                          {[20, 15, 10, 5, 0].map((n) => (
                            <div className="notas-grid-line" key={n} />
                          ))}
                          <div className="notas-bars">
                            <div className="notas-column">
                              <div className="notas-bar-track">
                                <div className="notas-bar-epd" style={{ height: "85%" }} />
                              </div>
                              <span>EPD</span>
                            </div>
                            <div className="notas-column">
                              <div className="notas-bar-track">
                                <div className="notas-bar-efd" />
                              </div>
                              <span>EFD</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="notas-detail-card">
                      <h2>Detalle de notas</h2>
                      <div className="notas-detail-list">
                        <div className="notas-detail-row">
                          <span className="notas-dot epd-dot" />
                          <span className="notas-detail-name">
                            Evaluación Parcial Definitiva<br />(40%)
                          </span>
                          <span className="notas-grade">17</span>
                          <button className="notas-review">Solicitar revisión</button>
                        </div>
                        <div className="notas-detail-row">
                          <span className="notas-dot efd-dot" />
                          <span className="notas-detail-name">
                            Evaluación Final Definitiva (60%)
                          </span>
                          <span className="notas-grade pending-grade">--</span>
                          <button className="notas-review">Solicitar revisión</button>
                        </div>
                      </div>
                    </section>
                  </div>

                  <section className="notas-average-card">
                    <strong className="promedio-text">Promedio final: --</strong>
                    <span className="nota-minima-text">
                      Necesitas {notaMinimaFinal} ({puntosNecesarios.toFixed(2)} pts) en el Final para aprobar con {notaAprobatoria}
                    </span>
                  </section>
                </div>

              ) : pestanaAula === "Asistencias" ? (

                /* ========== SECCIÓN ASISTENCIAS ========== */
                <div className="asistencias-page">
                  <div className="asistencias-header">
                    <h2>Desarrollo de Interfaces 2</h2>
                  </div>

                  <div className="asistencias-card">
                    <div className="asistencias-table-wrapper">
                      <table className="asistencias-table">
                        <thead>
                          <tr>
                            <th className="col-estado">ESTADO</th>
                            <th className="col-estudiante">ESTUDIANTES</th>
                            {diasCompletos.map((dia) => (
                              <th key={dia} className="col-dia">{dia}</th>
                            ))}
                          </tr>
                        </thead>

                        <tbody>
                          {/* FILA DOCENTE */}
                          <tr className="fila-docente">
                            <td className="col-estado"></td>
                            <td className="col-estudiante">
                              <div className="docente-info">
                                <span className="label-docente">DOCENTE</span>
                                <strong>Enrique Arturo Estolar Sinfupu</strong>
                              </div>
                            </td>

                            {diasCompletos.map((dia) => {
                              const estado = obtenerEstado("DOCENTE", dia);

                              return (
                                <td key={`docente-${dia}`} className="asistencia-cell">
                                  <button
                                    type="button"
                                    className={`asistencia-indicador ${coloresEstado[estado]}`}
                                    onClick={() => cambiarAsistencia("DOCENTE", dia)}
                                    aria-label="Cambiar asistencia"
                                    title={
                                      estado === 0
                                        ? "Presente"
                                        : estado === 1
                                        ? "Tardanza"
                                        : "Ausente"
                                    }
                                  >
                                    {iconoAsistencia(estado)}
                                  </button>
                                </td>
                              );
                            })}
                          </tr>

                          {/* ESTUDIANTES */}
                          {alumnosCompletos.map((alumno, index) => (
                            <tr key={alumno}>
                              <td className="col-estado">
                                <span className="estado-activo">Activo</span>
                              </td>

                              <td className="col-estudiante">
                                <div className="estudiante-info">
                                  <div className="alumno-avatar">
                                    {alumno.charAt(0)}
                                  </div>
                                  <span>{alumno}</span>
                                </div>
                              </td>

                              {diasCompletos.map((dia) => {
                                const estado = obtenerEstado(alumno, dia);

                                return (
                                  <td
                                    key={`${index}-${dia}`}
                                    className="asistencia-cell"
                                  >
                                    <button
                                      type="button"
                                      className={`asistencia-indicador ${coloresEstado[estado]}`}
                                      onClick={() => cambiarAsistencia(alumno, dia)}
                                      aria-label="Cambiar asistencia"
                                      title={
                                        estado === 0
                                          ? "Presente"
                                          : estado === 1
                                          ? "Tardanza"
                                          : "Ausente"
                                      }
                                    >
                                      {iconoAsistencia(estado)}
                                    </button>
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* LEYENDA */}
                    <div className="asistencias-leyenda">
                      <div>
                        <span className="leyenda-color leyenda-verde"></span>
                        <span>Presente</span>
                      </div>

                      <div>
                        <span className="leyenda-color leyenda-amarillo"></span>
                        <span>Tardanza</span>
                      </div>

                      <div>
                        <span className="leyenda-color leyenda-rojo"></span>
                        <span>Ausente</span>
                      </div>
                    </div>

                    <div className="asistencias-ayuda"></div>
                  </div>
                </div>

              ) : (
                <div className="aula-other-content">
                  <h2>{pestanaAula}</h2>
                  <p>Información de {pestanaAula} de Desarrollo de Interfaces 2.</p>
                </div>
              )}
            </section>
          </div>
        ) : pagina === "unidades" ? (
          <UnidadesDidacticas onAbrirAula={abrirAula} />
        ) : (
          /* ========== INICIO ========== */
          <div className="dashboard">
            <main className="dashboard-main">
              <section className="card classes-card">
                <div className="tabs">
                  <button className="tab active-tab">Mis clases</button>
                  <button className="tab">Mi horario</button>
                </div>

                <div className="empty-classes">
                  <div className="class-illustration">
                    <div className="student">♙</div>
                    <div className="laptop">▱</div>
                  </div>
                  <h3>No pudimos cargar tus clases</h3>
                  <p>Inténtalo nuevamente en unos minutos.</p>
                </div>
              </section>

              <section className="card pending-card">
                <h2>Mis pendientes</h2>

                <div className="pending-item highlighted">
                  <div className="pending-icon">▤</div>
                  <div className="pending-content">
                    <div className="pending-title">
                      ¿Entregaste tu tarea? 📚 👀
                      <span className="reminder">RECORDATORIO</span>
                    </div>
                    <p>
                      En caso no hayas entregado tu tarea de la U.D. Desarrollo Profesional del Desarrollo De Sistemas Front-End Y Back-End - Est, aún estás a tiempo de completarla.
                    </p>
                    <div className="pending-info">
                      <span>Vence el: 06.12.26</span>
                      <span className="separator">|</span>
                      <span>Obligatoria</span>
                    </div>
                  </div>
                  <span className="pending-arrow">›</span>
                </div>

                <div className="pending-item">
                  <div className="pending-icon">▤</div>
                  <div className="pending-content">
                    <div className="pending-title">
                      ¿Entregaste tu tarea? 📚 👀
                      <span className="reminder">RECORDATORIO</span>
                    </div>
                    <p>
                      En caso no hayas entregado tu tarea de la U.D. Análisis Y Diseño De Sistemas Orientados A Objetos del Desarrollo De Sistemas Front-End Y Back-End - Est, aún estás a tiempo de completarla.
                    </p>
                    <div className="pending-info">
                      <span>Vence el: 11.12.26</span>
                      <span className="separator">|</span>
                      <span>Obligatoria</span>
                    </div>
                  </div>
                  <span className="pending-arrow">›</span>
                </div>
              </section>
            </main>

            <aside className="publications">
              <div className="publications-heading">
                <h2>Publicaciones</h2>
                <a href="#publicaciones">Ver todo</a>
              </div>

              <article className="publication">
                <div className="publication-image purple-image">
                  <span>EVALUACIÓN</span>
                  <strong>SUSTITUTORIA</strong>
                  <small>Inscripciones abiertas</small>
                </div>
                <div className="publication-text">
                  <span className="featured">DESTACADO</span>
                  <h3>EVALUACIÓN SUSTITUTORIA ¡Inscripciones abiertas!</h3>
                  <p>Andrea Arcela</p>
                </div>
              </article>

              <article className="publication">
                <div className="publication-image pink-image">
                  <strong>CREAR<br />MARCAS</strong>
                  <span>Diseño gráfico</span>
                </div>
                <div className="publication-text">
                  <h3>🎉 ¡Último día para postular! Si estudias Diseño Gráfico...</h3>
                  <p>Empleabilidad</p>
                  <small>Norma Marín</small>
                </div>
              </article>

              <article className="publication">
                <div className="publication-image pink-image">
                  <strong>CREAR<br />MARCAS</strong>
                  <span>Tu talento importa</span>
                </div>
                <div className="publication-text">
                  <h3>🚀 ¡Lleva tu talento a una marca real! Si estudias Diseño Gráfico...</h3>
                  <p>Empleabilidad</p>
                  <small>Norma Marín</small>
                </div>
              </article>

              <article className="publication">
                <div className="publication-image green-image">
                  <strong>CAPACIDADES<br />Y SUEÑOS</strong>
                </div>
                <div className="publication-text">
                  <h3>La discapacidad no define las capacidades ni los sueños...</h3>
                  <p>Desarrollo estudiantil</p>
                  <small>Fernando Perez</small>
                </div>
              </article>
            </aside>
          </div>
        )}
      </div>

      <button className="chat-button">
        <span>SAE</span>
        <small>chat</small>
      </button>
    </div>
  );
}

export default App;
