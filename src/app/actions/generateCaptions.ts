'use server'

import { generateText, Output } from 'ai'
import { anthropic } from '@ai-sdk/anthropic'
import { CaptionsSchema } from '@/lib/caption-schema'
import { buildSystemPrompt, buildUserMessage } from '@/lib/brand-voice'
import { validateOutput, type ValidationResult } from '@/lib/validate-output'

export async function generateCaptions(script: string): Promise<ValidationResult> {
  if (!script.trim()) {
    throw new Error('Script cannot be empty')
  }

  const { output } = await generateText({
    model: anthropic('claude-sonnet-4-6'),
    output: Output.object({ schema: CaptionsSchema }),
    system: buildSystemPrompt(),
    prompt: buildUserMessage(script),
  })

  return validateOutput(output)
}
