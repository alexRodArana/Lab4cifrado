import { useState } from "react";
import { cifrar, descifrar } from "./utils/crypto";

function App() {
  const [texto, setTexto] = useState("");
  const [clave, setClave] = useState("");
  const [textoCifrado, setTextoCifrado] = useState("");
  const [textoDescifrado, setTextoDescifrado] = useState("");

  const handleCifrar = () => {
    if (!texto.trim()) {
      alert("Escribe un texto");
      return;
    }

    if (!clave.trim()) {
      alert("Escribe una clave secreta");
      return;
    }

    const resultado = cifrar(texto, clave);
    setTextoCifrado(resultado);
    setTextoDescifrado("");
  };

  const handleDescifrar = () => {
    if (!textoCifrado) {
      alert("Primero cifra un texto");
      return;
    }

    if (!clave.trim()) {
      alert("Escribe la clave secreta");
      return;
    }

    const resultado = descifrar(textoCifrado, clave);

    if (!resultado) {
      alert("La clave es incorrecta o el texto no se pudo descifrar");
      return;
    }

    setTextoDescifrado(resultado);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Cifrado y Descifrado</h1>

        <input
          type="text"
          placeholder="Escribe un texto"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Escribe la clave secreta"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          style={styles.input}
        />

        <div style={styles.buttons}>
          <button onClick={handleCifrar} style={styles.button}>
            Cifrar
          </button>

          <button onClick={handleDescifrar} style={styles.button}>
            Descifrar
          </button>
        </div>

        <p><strong>Texto cifrado:</strong></p>
        <div style={styles.box}>
          {textoCifrado || "Cifrado"}
        </div>

        <p><strong>Texto descifrado:</strong></p>
        <div style={styles.box}>
          {textoDescifrado || "Original"}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "500px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    boxSizing: "border-box",
  },
  buttons: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px",
    background: "#2563eb",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px",
  },
  box: {
    background: "#eee",
    padding: "10px",
    marginBottom: "15px",
    wordBreak: "break-word",
    minHeight: "24px",
    borderRadius: "6px",
  },
};

export default App;