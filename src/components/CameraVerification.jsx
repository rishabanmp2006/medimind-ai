import React, { useEffect, useRef, useState } from 'react'
import { Camera, X, Play } from 'lucide-react'

export function CameraVerification({ onCancel, onVerified, medicine }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [permissionError, setPermissionError] = useState(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [detectionStatus, setDetectionStatus] = useState(null) // 'ok' | 'fail' | null

  useEffect(() => {
    let mounted = true
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false,
        })
        if (!mounted) return
        streamRef.current = stream
        if (videoRef.current) videoRef.current.srcObject = stream
      } catch (err) {
        console.error('Camera error', err)
        setPermissionError(err.message || 'Camera access denied')
      }
    }
    startCamera()
    return () => {
      mounted = false
      stopCamera()
    }
  }, [])

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
  }

  const handleCapture = async () => {
    if (!videoRef.current) return
    setIsCapturing(true)
    try {
      const canvas = document.createElement('canvas')
      const ratio = 16 / 9
      const width = videoRef.current.videoWidth || 1280
      const height = Math.round(width / ratio)
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(videoRef.current, 0, 0, width, height)
      const dataUrl = canvas.toDataURL('image/png')

      // TODO: Plug TensorFlow.js pill recognition here using dataUrl

      await new Promise((r) => setTimeout(r, 800))
      const confidence = Math.random()
      const matched = confidence > 0.45
      setDetectionStatus(matched ? 'ok' : 'fail')

      if (matched) {
        stopCamera()
        onVerified &&
          onVerified({
            medicine,
            time: new Date().toLocaleTimeString(),
            date: new Date().toLocaleDateString(),
          })
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsCapturing(false)
      setTimeout(() => stopCamera(), 500)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <Camera className="w-6 h-6 text-white" />
            <h3 className="text-lg font-semibold text-white">Verify Medicine</h3>
            <span className="ml-3 text-sm text-slate-300">{medicine?.name}</span>
          </div>
          <button
            onClick={() => {
              stopCamera()
              onCancel && onCancel()
            }}
            aria-label="Close"
            className="p-2 rounded-lg hover:bg-slate-700"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-6">
          {permissionError ? (
            <div className="p-6 bg-red-50 rounded-lg text-red-700">
              Camera error: {permissionError}
            </div>
          ) : (
            <div className="relative rounded-lg overflow-hidden bg-black">
              <div className="w-full aspect-video">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 pointer-events-none flex items-end justify-center p-4">
                <div
                  className={`w-3/4 border-4 rounded-xl p-4 ${
                    detectionStatus === 'ok'
                      ? 'border-green-400'
                      : detectionStatus === 'fail'
                      ? 'border-red-400'
                      : 'border-white/30'
                  } bg-white/5 backdrop-blur-sm`}
                >
                  <p className="text-white text-center text-lg font-medium">
                    Point camera at your medicine pill
                  </p>
                  <p className="text-sm text-slate-200/80 text-center mt-2">
                    Center the pill in the box and tap Capture
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 flex gap-3 justify-center">
            <button
              onClick={handleCapture}
              disabled={isCapturing || !!permissionError}
              className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 disabled:opacity-50 flex items-center gap-2 text-white"
            >
              <Play className="w-5 h-5" />
              <span>{isCapturing ? 'Capturing...' : 'Verify Medicine Taken'}</span>
            </button>
            <button
              onClick={() => {
                stopCamera()
                onCancel && onCancel()
              }}
              className="px-6 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 active:scale-95 flex items-center gap-2 text-white"
            >
              <X className="w-5 h-5" /> Cancel
            </button>
          </div>

          <div className="mt-4 text-center text-sm text-slate-300">
            <p>Tip: use good lighting and hold the pill steady for 2 seconds.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
