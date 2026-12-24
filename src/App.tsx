import { useState } from 'react'
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import './App.css'

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error'

// Pretend upload: waits 2 seconds, fails about 1 time in 3
function fakeUpload(photo: string): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!photo || Math.random() < 0.33) {
        reject(new Error('Upload failed'))
      } else {
        resolve()
      }
    }, 2000)
  })
}

function App() {
  const [photo, setPhoto] = useState<string | null>(null)
  const [status, setStatus] = useState<UploadStatus>('idle')
  const [message, setMessage] = useState<string | null>(null)

  const takePhoto = async () => {
    setMessage(null)
    setStatus('idle')
    try {
      const image = await Camera.getPhoto({
        quality: 80,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      })
      setPhoto(image.dataUrl ?? null)
    } catch {
      setMessage('No photo taken')
    }
  }

  const uploadPhoto = async () => {
    if (!photo) return
    setStatus('uploading')
    setMessage(null)
    try {
      await fakeUpload(photo)
      setStatus('success')
      setMessage('Photo uploaded!')
    } catch {
      setStatus('error')
      setMessage('Upload failed. Please try again.')
    }
  }

  const isUploading = status === 'uploading'

  return (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <h1>Camera Practice</h1>

      <button onClick={takePhoto} disabled={isUploading}>
        Take a photo
      </button>

      {photo && (
        <img
          src={photo}
          alt="Your photo"
          style={{ marginTop: 16, width: '100%', borderRadius: 12 }}
        />
      )}

      {photo && status !== 'success' && (
        <button onClick={uploadPhoto} disabled={isUploading} style={{ marginTop: 16 }}>
          {isUploading ? 'Uploading...' : status === 'error' ? 'Retry upload' : 'Upload photo'}
        </button>
      )}

      {message && (
        <p style={{ color: status === 'error' ? 'red' : status === 'success' ? 'green' : 'inherit' }}>
          {message}
        </p>
      )}
    </div>
  )
}

export default App