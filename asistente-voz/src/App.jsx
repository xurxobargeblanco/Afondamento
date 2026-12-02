import { useState, useRef } from 'react'

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition

function App() {
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const recognitionRef = useRef(null)

  const startListening = () => {
    if (!SpeechRecognition) {
      setTranscript('Este navegador non soporta o recoñecemento de voz')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'es-ES'

    recognition.onstart = () => setListening(true)
    recognition.onend = () => setListening(false)
    recognition.onresult = (event) => {
      setTranscript(event.results[0][0].transcript)
    }
    recognition.onerror = (event) => {
      setTranscript('Erro: ' + event.error)
    }

    recognitionRef.current = recognition
    recognition.start()
  }

  const stopListening = () => {
    recognitionRef.current?.stop()
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Proba de voz</h1>
      <button onClick={listening ? stopListening : startListening}>
        {listening ? 'Deter' : 'Escoitar'}
      </button>
      <p>Estado: {listening ? 'Escoitando...' : 'Parado'}</p>
      <p>Texto recoñecido: {transcript}</p>
    </div>
  )
}

export default App