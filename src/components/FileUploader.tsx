'use client'

import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Card, CardContent } from '@/components/ui/card'
import { Progress, ProgressValue } from '@/components/ui/progress'
import { Upload } from 'lucide-react'

interface FileUploaderProps {
  onFileReady: (base64Data: string, mimeType: string, fileName: string) => void
  onError: (message: string) => void
  readingProgress: number | null
  setReadingProgress: (progress: number | null) => void
  disabled: boolean
}

export function FileUploader({
  onFileReady,
  onError,
  readingProgress,
  setReadingProgress,
  disabled,
}: FileUploaderProps) {
  const handleFile = useCallback(
    async (file: File) => {
      setReadingProgress(0)

      try {
        const buffer = await file.arrayBuffer()
        setReadingProgress(50)

        // Convert to base64
        const bytes = new Uint8Array(buffer)
        let binary = ''
        const chunkSize = 8192
        for (let i = 0; i < bytes.length; i += chunkSize) {
          const chunk = bytes.subarray(i, i + chunkSize)
          binary += String.fromCharCode(...chunk)
        }
        const base64 = btoa(binary)

        setReadingProgress(100)
        const mimeType = file.type || 'video/mp4'
        onFileReady(base64, mimeType, file.name)
      } catch {
        onError('Failed to read file — please try again')
        setReadingProgress(null)
      }
    },
    [onFileReady, onError, setReadingProgress],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'video/mp4': ['.mp4'],
      'video/quicktime': ['.mov'],
      'video/x-quicktime': ['.mov'],
      'video/mov': ['.mov'],
    },
    maxSize: 500 * 1024 * 1024,
    maxFiles: 1,
    disabled,
    onDropAccepted: ([file]) => handleFile(file),
    onDropRejected: ([rejection]) => {
      const code = rejection.errors[0]?.code
      if (code === 'file-too-large') {
        onError('File exceeds 500MB limit')
      } else if (code === 'file-invalid-type') {
        onError('Only MP4 and MOV files are supported')
      } else {
        onError('File rejected — check format and size')
      }
    },
  })

  const isReading = readingProgress !== null

  return (
    <Card
      {...getRootProps()}
      className={`cursor-pointer border-2 border-dashed transition-colors ${
        disabled ? 'opacity-50 pointer-events-none' : ''
      } ${
        isDragActive
          ? 'border-primary bg-primary/5'
          : 'border-muted-foreground/25 hover:border-primary/50'
      }`}
    >
      <CardContent className="flex flex-col items-center justify-center min-h-[160px] py-8">
        <input {...getInputProps()} />

        {isReading ? (
          <div className="w-full max-w-xs space-y-3 text-center">
            <p className="text-sm font-medium">Reading file...</p>
            <Progress value={readingProgress}>
              <ProgressValue />
            </Progress>
          </div>
        ) : isDragActive ? (
          <div className="text-center space-y-2">
            <Upload className="mx-auto h-10 w-10 text-primary" />
            <p className="text-sm font-medium">Drop your video here</p>
          </div>
        ) : (
          <div className="text-center space-y-2">
            <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="text-sm font-medium">
              Drag and drop an MP4 or MOV file
            </p>
            <p className="text-xs text-muted-foreground">
              or click to browse
            </p>
            <p className="text-xs text-muted-foreground">Up to 500 MB</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
