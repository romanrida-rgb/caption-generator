'use client'

import { useState } from 'react'
import { InputPanel } from '@/components/InputPanel'
import { CaptionOutputPanel } from '@/components/CaptionOutputPanel'
import { Card, CardContent } from '@/components/ui/card'
import type { ValidationResult } from '@/lib/validate-output'

export default function Home() {
  const [result, setResult] = useState<ValidationResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleResult = (newResult: ValidationResult) => {
    setResult(newResult)
    setError(null)
  }

  const handleError = (message: string) => {
    setError(message)
    setResult(null)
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
        onLoading={setLoading}
      />

      {error && (
        <Card className="mt-8 border-destructive/50 bg-destructive/10">
          <CardContent className="py-4">
            <p className="text-sm text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {result && result.violations.length > 0 && (
        <Card className="mt-8 border-yellow-500/50 bg-yellow-500/10">
          <CardContent className="py-4">
            <p className="text-sm text-yellow-400">
              Brand voice check: {result.violations.join(', ')} detected — review flagged phrases
            </p>
          </CardContent>
        </Card>
      )}

      {loading && !result && (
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

      {result && (
        <div className="mt-8">
          <CaptionOutputPanel captions={result.output} />
        </div>
      )}

      {!result && !error && !loading && (
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Paste a script above to get started
          </p>
        </div>
      )}
    </div>
  )
}
