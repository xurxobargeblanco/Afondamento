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
      console.log('Erro de voz:', event.error, event)

      const mensaxes = {
        'no-speech': 'Non se detectou voz. Fala xusto despois de premer o botón.',
        'network': 'Erro de rede: o recoñecemento precisa conexión.',
        'not-allowed': 'Permiso do micrófono denegado.',
        'audio-capture': 'Non se atopa ningún micrófono.',
        'aborted': 'A escoita foi interrompida.',
      }

      setTranscript(mensaxes[event.error] || 'Erro descoñecido: ' + event.error)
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

