'use server'

import { GoogleGenAI, createPartFromUri } from '@google/genai'

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY!,
})

/**
 * Transcribe a video from base64-encoded data.
 * Skips Vercel Blob — file bytes travel client -> server action -> Gemini.
 * Works for files up to ~20MB (base64 inflates by 33%, so ~15MB source).
 * For larger files, use the blob-based transcribe() action instead.
 */
export async function transcribeBase64(
  base64Data: string,
  mimeType: string,
): Promise<string> {
  if (!base64Data) {
    throw new Error('No video data provided')
  }

  // Convert base64 back to binary
  const binaryString = atob(base64Data)
  const bytes = new Uint8Array(binaryString.length)
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i)
  }
  const videoBlob = new Blob([bytes], { type: mimeType })

  // Upload to Gemini Files API
  let file = await ai.files.upload({
    file: videoBlob,
    config: { displayName: 'transcription-source', mimeType },
  })

  // Poll until ACTIVE (videos take 10-60s depending on length)
  while (file.state === 'PROCESSING') {
    await new Promise((r) => setTimeout(r, 3000))
    file = await ai.files.get({ name: file.name! })
  }
  if (file.state === 'FAILED') {
    throw new Error(
      'Video processing failed — file may be corrupt or in an unsupported format',
    )
  }

  // Transcribe with Gemini 2.5 Flash
  const result = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      createPartFromUri(file.uri!, file.mimeType!),
      'Transcribe only the spoken words in this video. Output plain text with no timestamps, speaker labels, or formatting.',
    ],
  })
  const transcript =
    result.candidates?.[0]?.content?.parts?.[0]?.text ?? ''

  // Cleanup — delete Gemini file (non-fatal)
  await ai.files.delete({ name: file.name! }).catch(() => {})

  if (!transcript.trim()) {
    throw new Error(
      'Transcription returned empty — video may have no audible speech',
    )
  }

  return transcript
}
