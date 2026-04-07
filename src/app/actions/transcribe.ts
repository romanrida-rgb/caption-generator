'use server'

import { GoogleGenAI, createPartFromUri } from '@google/genai'
import { del } from '@vercel/blob'

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY!,
})

export async function transcribe(
  blobUrl: string,
  mimeType: string,
): Promise<string> {
  // 1. Fetch video from Vercel Blob (public access — no auth header needed)
  const response = await fetch(blobUrl)
  if (!response.ok) {
    throw new Error('Failed to fetch video from blob storage')
  }
  const buffer = await response.arrayBuffer()
  const videoBlob = new Blob([buffer], { type: mimeType })

  // 2. Upload to Gemini Files API
  let file = await ai.files.upload({
    file: videoBlob,
    config: { displayName: 'transcription-source', mimeType },
  })

  // 3. Poll until ACTIVE (videos take 10-60s depending on length)
  while (file.state === 'PROCESSING') {
    await new Promise((r) => setTimeout(r, 3000))
    file = await ai.files.get({ name: file.name! })
  }
  if (file.state === 'FAILED') {
    throw new Error(
      'Video processing failed — file may be corrupt or in an unsupported format',
    )
  }

  // 4. Transcribe with Gemini 2.5 Flash
  const result = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      createPartFromUri(file.uri!, file.mimeType!),
      'Transcribe only the spoken words in this video. Output plain text with no timestamps, speaker labels, or formatting.',
    ],
  })
  const transcript =
    result.candidates?.[0]?.content?.parts?.[0]?.text ?? ''

  // 5. Cleanup — delete Gemini file and Vercel Blob (both non-fatal)
  await ai.files.delete({ name: file.name! }).catch(() => {})
  await del(blobUrl).catch(() => {})

  if (!transcript.trim()) {
    throw new Error(
      'Transcription returned empty — video may have no audible speech',
    )
  }

  return transcript
}
