import { useState } from 'react'

const mensajesComunes = [
  { id: 1, texto: 'Quiero agua', icono: '💧' },
  { id: 2, texto: 'Tengo hambre', icono: '🍽️' },
  { id: 3, texto: 'Necesito ir al baño', icono: '🚻' },
  { id: 4, texto: 'Quiero dormir', icono: '😴' },
  { id: 5, texto: 'Me siento bien', icono: '😊' },
  { id: 6, texto: 'Quiero ayuda', icono: '✋' },
]

const mensajesEmergencia = [
  { id: 'e1', texto: 'Necesito un médico.', icono: '🚑' },
  { id: 'e2', texto: 'Quiero ir a casa.', icono: '🏠' },
  { id: 'e3', texto: 'Necesito a mi familiar.', icono: '👨‍👩‍👧' },
  { id: 'e4', texto: 'Me siento mal.', icono: '😖' },
  { id: 'e5', texto: 'Estoy en peligro.', icono: '🆘' },
]

function App() {
  const [textoMostrado, setTextoMostrado] = useState('')
  const [mostrarEmergencia, setMostrarEmergencia] = useState(false)

  // Convertidor de texto a voz
  function hablar(texto: string) {
    window.speechSynthesis.cancel()
    const voz = new SpeechSynthesisUtterance(texto)
    voz.lang = 'es-ES'
    voz.rate = 0.9
    window.speechSynthesis.speak(voz)
  }

  function alTocar(texto: string) {
    setTextoMostrado(texto)
    hablar(texto)
    setMostrarEmergencia(false)
  }

  return (
    <div>
      <h1 className="titulo">📢 Aplicación de Comunicación</h1>

      <div className="caja-mensaje">
        {textoMostrado || 'Toca un botón para ver y escuchar el mensaje'}
      </div>

      <h2 className="subtitulo">Mensajes frecuentes</h2>
      <div className="contenedor-botones">
        {mensajesComunes.map((m) => (
          <button
            key={m.id}
            onClick={() => alTocar(m.texto)}
            className="boton"
          >
            <span className="icono">{m.icono}</span>
            {m.texto}
          </button>
        ))}
      </div>

      <button
        onClick={() => setMostrarEmergencia(!mostrarEmergencia)}
        className="boton-emergencia"
      >
        🚨 EMERGENCIA
      </button>

      {mostrarEmergencia && (
        <div className="caja-emergencia">
          <h2 className="subtitulo" style={{ textAlign: 'center' }}>Selecciona tu ayuda</h2>
          {mensajesEmergencia.map((m) => (
            <button
              key={m.id}
              onClick={() => alTocar(m.texto)}
              className="boton-ayuda"
            >
              {m.icono} {m.texto}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default App