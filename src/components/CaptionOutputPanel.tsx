'use client'

import { useState } from 'react'
import type { CaptionsResult } from '@/lib/caption-schema'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { PlatformTab } from '@/components/PlatformTab'
import { Check, Copy } from 'lucide-react'

interface CaptionOutputPanelProps {
  captions: CaptionsResult
}

function formatCopyAll(captions: CaptionsResult): string {
  const ig = captions.instagram
  const tt = captions.tiktok
  const yt = captions.youtube

  const igHashtags = ig.hashtags.map((h) => `#${h.replace(/^#/, '')}`).join(' ')
  const ttHashtags = tt.hashtags.map((h) => `#${h.replace(/^#/, '')}`).join(' ')

  return [
    '=== INSTAGRAM ===',
    '',
    ig.caption,
    '',
    igHashtags,
    '',
    '',
    '=== TIKTOK ===',
    '',
    tt.caption,
    '',
    ttHashtags,
    '',
    '',
    '=== YOUTUBE ===',
    '',
    `Title: ${yt.title}`,
    '',
    yt.description,
  ].join('\n')
}

export function CaptionOutputPanel({ captions }: CaptionOutputPanelProps) {
  const [copiedAll, setCopiedAll] = useState(false)

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(formatCopyAll(captions))
    setCopiedAll(true)
    setTimeout(() => setCopiedAll(false), 1500)
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="instagram">
        <TabsList className="w-full">
          <TabsTrigger value="instagram" className="flex-1">Instagram</TabsTrigger>
          <TabsTrigger value="tiktok" className="flex-1">TikTok</TabsTrigger>
          <TabsTrigger value="youtube" className="flex-1">YouTube</TabsTrigger>
        </TabsList>

        <TabsContent value="instagram" className="mt-6">
          <PlatformTab platform="instagram" data={captions.instagram} />
        </TabsContent>

        <TabsContent value="tiktok" className="mt-6">
          <PlatformTab platform="tiktok" data={captions.tiktok} />
        </TabsContent>

        <TabsContent value="youtube" className="mt-6">
          <PlatformTab platform="youtube" data={captions.youtube} />
        </TabsContent>
      </Tabs>

      <div className="pt-4">
        <Button
          variant="secondary"
          onClick={handleCopyAll}
          className="w-full min-h-[44px] sm:w-auto"
        >
          {copiedAll ? (
            <Check className="size-4 mr-1.5 text-primary" />
          ) : (
            <Copy className="size-4 mr-1.5" />
          )}
          {copiedAll ? 'Copied All!' : 'Copy All Platforms'}
        </Button>
      </div>
    </div>
  )
}
