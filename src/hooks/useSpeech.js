import { useEffect, useRef, useState } from 'react'

export default function useSpeech({ rate = 0.9, pitch = 1 } = {}) {
  const synthRef = useRef(typeof window !== 'undefined' ? window.speechSynthesis : null)
  const queueRef = useRef([])
  const [isSupported, setIsSupported] = useState(
    typeof window !== 'undefined' && 'speechSynthesis' in window,
  )
  const [isSpeaking, setIsSpeaking] = useState(false)

  useEffect(() => {
    if (!isSupported || !synthRef.current) return

    const handleEnd = () => {
      setIsSpeaking(false)
      if (queueRef.current.length) {
        const next = queueRef.current.shift()
        speak(next.text, next.callbacks)
      }
    }

    synthRef.current.onend = handleEnd
    synthRef.current.onstart = () => setIsSpeaking(true)
    synthRef.current.onerror = (e) => {
      console.error('Speech error', e)
      setIsSpeaking(false)
    }

    return () => {
      try {
        synthRef.current.cancel()
      } catch (e) {
        // ignore
      }
    }
  }, [isSupported])

  const speak = (text, { onstart, onend, onerror } = {}) => {
    if (!isSupported || !synthRef.current) {
      onerror && onerror(new Error('Speech not supported'))
      return
    }

    try {
      const utter = new SpeechSynthesisUtterance(text)
      utter.rate = rate
      utter.pitch = pitch
      utter.onstart = onstart
      utter.onend = onend
      utter.onerror = onerror

      if (isSpeaking) {
        queueRef.current.push({ text, callbacks: { onstart, onend, onerror } })
      } else {
        synthRef.current.speak(utter)
      }
    } catch (err) {
      console.error('speak error', err)
      onerror && onerror(err)
    }
  }

  const pause = () => {
    if (!isSupported || !synthRef.current) return
    synthRef.current.pause()
  }

  const resume = () => {
    if (!isSupported || !synthRef.current) return
    synthRef.current.resume()
  }

  const cancel = () => {
    if (!isSupported || !synthRef.current) return
    queueRef.current = []
    synthRef.current.cancel()
    setIsSpeaking(false)
  }

  return { isSupported, isSpeaking, speak, pause, resume, cancel }
}
