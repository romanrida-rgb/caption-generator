'use client'

import { useState, useTransition } from 'react'
import { generateCaptions } from '@/app/actions/generateCaptions'
import type { ValidationResult } from '@/lib/validate-output'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, FileText, Video } from 'lucide-react'
import { FileUploader } from '@/components/FileUploader'

type InputMode = 'paste' | 'upload'

interface InputPanelProps {
  onResult: (result: ValidationResult) => void
  onError: (error: string) => void
  onLoading: (loading: boolean) => void
  onFileReady: (base64Data: string, mimeType: string, fileName: string) => void
  readingProgress: number | null
  setReadingProgress: (progress: number | null) => void
  disabled: boolean
}

export function InputPanel({
  onResult,
  onError,
  onLoading,
  onFileReady,
  readingProgress,
  setReadingProgress,
  disabled,
}: InputPanelProps) {
  const [script, setScript] = useState('')
  const [isPending, startTransition] = useTransition()
  const [hasGenerated, setHasGenerated] = useState(false)
  const [mode, setMode] = useState<InputMode>('paste')

  const handleGenerate = () => {
    startTransition(async () => {
      onLoading(true)
      try {
        const result = await generateCaptions(script)
        onResult(result)
        setHasGenerated(true)
      } catch (err) {
        onError(err instanceof Error ? err.message : 'An unexpected error occurred')
      } finally {
        onLoading(false)
      }
    })
  }

  return (
    <div className="space-y-4">
      {/* Mode toggle */}
      <div className="flex gap-1 rounded-lg bg-muted p-1">
        <button
          type="button"
          onClick={() => setMode('paste')}
          disabled={disabled}
          className={`flex-1 flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            mode === 'paste'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          } ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
        >
          <FileText className="h-4 w-4" />
          Paste Script
        </button>
        <button
          type="button"
          onClick={() => setMode('upload')}
          disabled={disabled}
          className={`flex-1 flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            mode === 'upload'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          } ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
        >
          <Video className="h-4 w-4" />
          Upload Video
        </button>
      </div>

      {/* Content area */}
      {mode === 'paste' ? (
        <Card>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Paste your video script or transcript here..."
              value={script}
              onChange={(e) => setScript(e.target.value)}
              className="min-h-[200px] resize-y"
            />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {script.length} characters
              </span>
              <Button
                onClick={handleGenerate}
                disabled={isPending || !script.trim() || disabled}
              >
                {isPending ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Generating...
                  </>
                ) : hasGenerated ? (
                  'Regenerate'
                ) : (
                  'Generate Captions'
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <FileUploader
          onFileReady={onFileReady}
          onError={onError}
          readingProgress={readingProgress}
          setReadingProgress={setReadingProgress}
          disabled={disabled}
        />
      )}
    </div>
  )
}
