'use client'

import type { CaptionsResult } from '@/lib/caption-schema'
import { PLATFORM_RULES } from '@/lib/platform-rules'
import { getHookPreview } from '@/lib/truncate-preview'
import { getCharCountStatus, getYouTubeCharCountStatus, type CharCountStatus } from '@/lib/char-count'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CopyButton } from '@/components/CopyButton'
import { PlatformRulesRef } from '@/components/PlatformRulesRef'

interface PlatformTabProps {
  platform: 'instagram' | 'tiktok' | 'youtube'
  data: CaptionsResult['instagram'] | CaptionsResult['tiktok'] | CaptionsResult['youtube']
}

function statusVariant(status: CharCountStatus): 'default' | 'secondary' | 'destructive' {
  if (status === 'ok') return 'default'
  if (status === 'near') return 'secondary'
  return 'destructive'
}

function statusLabel(status: CharCountStatus): string {
  if (status === 'ok') return 'OK'
  if (status === 'near') return 'Near limit'
  return 'Over limit'
}

function hashtagStatus(count: number, max: number): CharCountStatus {
  if (count >= max) return 'over'
  if (count >= max - 1) return 'near'
  return 'ok'
}

function InstagramTikTokTab({
  platform,
  data,
}: {
  platform: 'instagram' | 'tiktok'
  data: { caption: string; hashtags: string[]; charCount: number }
}) {
  const hookPreview = getHookPreview(data.caption, platform)
  const charInfo = getCharCountStatus(data.caption, platform, data.hashtags)
  const rules = PLATFORM_RULES[platform]
  const hStatus = hashtagStatus(data.hashtags.length, rules.maxHashtags)

  return (
    <div className="space-y-8">
      {/* Hook Truncation Preview */}
      <section>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">
          Hook preview <span className="text-xs italic">(approximate)</span>
        </h3>
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="py-4 px-5">
            <p className="text-base leading-relaxed text-foreground">{hookPreview}</p>
          </CardContent>
        </Card>
      </section>

      {/* Full Caption */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-muted-foreground">Full Caption</h3>
          <CopyButton text={data.caption} />
        </div>
        <Card>
          <CardContent className="py-4 px-5">
            <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap break-words">
              {data.caption}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Character Count */}
      <section>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-sm text-muted-foreground">
            {charInfo.count} / {charInfo.max.toLocaleString()} chars
          </span>
          <Badge variant={statusVariant(charInfo.status)}>
            {statusLabel(charInfo.status)}
          </Badge>
        </div>
      </section>

      {/* Hashtags */}
      <section>
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <h3 className="text-sm font-medium text-muted-foreground">Hashtags</h3>
          <span className="text-sm text-muted-foreground">
            {data.hashtags.length} / {rules.maxHashtags}
          </span>
          <Badge variant={statusVariant(hStatus)}>
            {statusLabel(hStatus)}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.hashtags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              #{tag.replace(/^#/, '')}
            </Badge>
          ))}
        </div>
      </section>

      {/* Platform Rules */}
      <section>
        <PlatformRulesRef platform={platform} />
      </section>
    </div>
  )
}

function YouTubeTab({ data }: { data: { title: string; description: string; charCount: number } }) {
  const ytInfo = getYouTubeCharCountStatus(data.title, data.description)

  return (
    <div className="space-y-8">
      {/* Title */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-muted-foreground">Title</h3>
          <CopyButton text={data.title} label="Copy Title" />
        </div>
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="py-4 px-5">
            <p className="text-lg font-medium text-foreground">{data.title}</p>
          </CardContent>
        </Card>
        <div className="flex items-center gap-3 mt-3 flex-wrap">
          <span className="text-sm text-muted-foreground">
            {ytInfo.titleCount} / {ytInfo.titleMax} chars
          </span>
          <Badge variant={statusVariant(ytInfo.titleStatus)}>
            {statusLabel(ytInfo.titleStatus)}
          </Badge>
        </div>
      </section>

      {/* Description */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-muted-foreground">Description</h3>
          <CopyButton text={data.description} label="Copy Description" />
        </div>
        <Card>
          <CardContent className="py-4 px-5">
            <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap break-words">
              {data.description}
            </p>
          </CardContent>
        </Card>
        <div className="flex items-center gap-3 mt-3 flex-wrap">
          <span className="text-sm text-muted-foreground">
            {ytInfo.descCount} / {ytInfo.descMax.toLocaleString()} chars
          </span>
          <Badge variant={statusVariant(ytInfo.descStatus)}>
            {statusLabel(ytInfo.descStatus)}
          </Badge>
        </div>
      </section>

      {/* Platform Rules */}
      <section>
        <PlatformRulesRef platform="youtube" />
      </section>
    </div>
  )
}

export function PlatformTab({ platform, data }: PlatformTabProps) {
  if (platform === 'youtube') {
    return <YouTubeTab data={data as CaptionsResult['youtube']} />
  }

  return (
    <InstagramTikTokTab
      platform={platform}
      data={data as CaptionsResult['instagram']}
    />
  )
}
