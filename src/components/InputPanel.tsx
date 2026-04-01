'use client'

import { useState, useTransition } from 'react'
import { generateCaptions } from '@/app/actions/generateCaptions'
import type { ValidationResult } from '@/lib/validate-output'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Loader2 } from 'lucide-react'

interface InputPanelProps {
  onResult: (result: ValidationResult) => void
  onError: (error: string) => void
  onLoading: (loading: boolean) => void
}

export function InputPanel({ onResult, onError, onLoading }: InputPanelProps) {
  const [script, setScript] = useState('')
  const [isPending, startTransition] = useTransition()
  const [hasGenerated, setHasGenerated] = useState(false)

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
            disabled={isPending || !script.trim()}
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
  )
}
