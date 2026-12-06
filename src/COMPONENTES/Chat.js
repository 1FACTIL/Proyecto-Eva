
import { useState } from "react";

function Chat() {


  const [mensaje, setMensaje] = useState("");

 
  const [mensajes, setMensajes] = useState([]);


  function enviarMensaje() {

    if (mensaje.trim() !== "") {

      setMensajes([...mensajes, mensaje]);

      setMensaje("");

    }

  }

  return (
    <section className="chat">

      <h2>Mensajes</h2>

      {}
      <div className="lista-mensajes">

        {mensajes.map((texto, index) => (

          <p key={index}>
            💬 {texto}
          </p>

        ))}

      </div>

      {}  
      <input
        type="text"
        placeholder="Escribe un mensaje..."
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            enviarMensaje();
          }
        }}
      />

      {   }
      <button onClick={enviarMensaje}>
        Enviar
      </button>

    </section>
  );

}

export default Chat;
