'use client'

import { useState } from 'react'
import { InputPanel } from '@/components/InputPanel'
import { CaptionOutputPanel } from '@/components/CaptionOutputPanel'
import { Card, CardContent } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'
import { transcribeBase64 } from '@/app/actions/transcribeBase64'
import { generateCaptions } from '@/app/actions/generateCaptions'
import type { ValidationResult } from '@/lib/validate-output'

type PipelinePhase =
  | { status: 'idle' }
  | { status: 'reading' }
  | { status: 'transcribing' }
  | { status: 'generating' }
  | { status: 'done' }
  | { status: 'error'; message: string; showFallback: boolean }

export default function Home() {
  const [result, setResult] = useState<ValidationResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [phase, setPhase] = useState<PipelinePhase>({ status: 'idle' })
  const [readingProgress, setReadingProgress] = useState<number | null>(null)

  const isProcessing =
    phase.status === 'reading' ||
    phase.status === 'transcribing' ||
    phase.status === 'generating'

  const handleResult = (newResult: ValidationResult) => {
    setResult(newResult)
    setError(null)
    setPhase({ status: 'done' })
  }

  const handleError = (message: string) => {
    setError(message)
    setResult(null)
    setPhase({ status: 'error', message, showFallback: false })
  }

  const handleLoading = (loading: boolean) => {
    if (loading) {
      setPhase({ status: 'generating' })
      setResult(null)
      setError(null)
    }
    // On loading=false, the result/error callbacks handle the phase transition
  }

  const handleFileReady = async (
    base64Data: string,
    mimeType: string,
    fileName: string,
  ) => {
    setReadingProgress(null)
    setResult(null)
    setError(null)
    setPhase({ status: 'transcribing' })

    try {
      const transcript = await transcribeBase64(base64Data, mimeType)

      setPhase({ status: 'generating' })
      const captionResult = await generateCaptions(transcript)

      setResult(captionResult)
      setError(null)
      setPhase({ status: 'done' })
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'An unexpected error occurred'

      // Transcription errors offer the manual-paste fallback
      const isTranscriptionError =
        message.includes('Transcription') ||
        message.includes('Video processing') ||
        message.includes('video') ||
        message.includes('fetch')

      setError(message)
      setResult(null)
      setPhase({
        status: 'error',
        message,
        showFallback: isTranscriptionError,
      })
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary">
          Caption Generator
        </h1>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          Generate platform-optimized captions in the OverseasDeFi brand voice.
        </p>
      </div>

      <InputPanel
        onResult={handleResult}
        onError={handleError}
        onLoading={handleLoading}
        onFileReady={handleFileReady}
        readingProgress={readingProgress}
        setReadingProgress={setReadingProgress}
        disabled={isProcessing}
      />

      {/* Error display */}
      {phase.status === 'error' && (
        <Card className="mt-8 border-destructive/50 bg-destructive/10">
          <CardContent className="py-4 space-y-2">
            <p className="text-sm text-destructive">{phase.message}</p>
            {phase.showFallback && (
              <p className="text-sm text-muted-foreground">
                You can paste the transcript manually using the &quot;Paste Script&quot; tab above.
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Non-pipeline error (from paste path's inline error) */}
      {error && phase.status !== 'error' && (
        <Card className="mt-8 border-destructive/50 bg-destructive/10">
          <CardContent className="py-4">
            <p className="text-sm text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Brand voice violations */}
      {result && result.violations.length > 0 && (
        <Card className="mt-8 border-yellow-500/50 bg-yellow-500/10">
          <CardContent className="py-4">
            <p className="text-sm text-yellow-400">
              Brand voice check: {result.violations.join(', ')} detected — review flagged phrases
            </p>
          </CardContent>
        </Card>
      )}

      {/* Transcribing state */}
      {phase.status === 'transcribing' && (
        <Card className="mt-8">
          <CardContent className="py-8 flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm font-medium">Transcribing your video...</p>
            <p className="text-xs text-muted-foreground">
              This may take up to a minute for longer videos
            </p>
          </CardContent>
        </Card>
      )}

      {/* Generating state */}
      {phase.status === 'generating' && !result && (
        <Card className="mt-8">
          <CardContent className="py-8 space-y-4">
            <div className="h-4 w-3/4 rounded bg-muted/30 animate-pulse" />
            <div className="h-4 w-1/2 rounded bg-muted/30 animate-pulse" />
            <div className="h-4 w-5/6 rounded bg-muted/30 animate-pulse" />
            <div className="h-4 w-2/3 rounded bg-muted/30 animate-pulse" />
            <p className="text-sm text-muted-foreground text-center pt-2">
              Generating your captions...
            </p>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {result && (
        <div className="mt-8">
          <CaptionOutputPanel captions={result.output} />
        </div>
      )}

      {/* Empty state */}
      {!result && phase.status === 'idle' && !error && (
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Paste a script or upload a video to get started
          </p>
        </div>
      )}
    </div>
  )
}
