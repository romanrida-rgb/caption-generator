'use client'

import { PLATFORM_RULES } from '@/lib/platform-rules'
import { Card, CardContent } from '@/components/ui/card'

interface PlatformRulesRefProps {
  platform: 'instagram' | 'tiktok' | 'youtube'
}

export function PlatformRulesRef({ platform }: PlatformRulesRefProps) {
  return (
    <Card className="border-border/40 bg-muted/5">
      <CardContent className="py-4 px-5">
        <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">
          Platform Rules
        </h4>

        {platform === 'youtube' ? (
          <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
            <div>
              <dt className="text-muted-foreground">Title max</dt>
              <dd className="text-foreground font-medium">{PLATFORM_RULES.youtube.titleMaxChars} chars</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Title visible</dt>
              <dd className="text-foreground font-medium">{PLATFORM_RULES.youtube.titleVisibleChars} chars</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Description max</dt>
              <dd className="text-foreground font-medium">{PLATFORM_RULES.youtube.descriptionMaxChars.toLocaleString()} chars</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Max hashtags</dt>
              <dd className="text-foreground font-medium">{PLATFORM_RULES.youtube.maxHashtags}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted-foreground">Required tag</dt>
              <dd className="text-primary font-medium">{PLATFORM_RULES.youtube.requiredTag}</dd>
            </div>
          </dl>
        ) : (
          <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
            <div>
              <dt className="text-muted-foreground">Max characters</dt>
              <dd className="text-foreground font-medium">{PLATFORM_RULES[platform].maxChars.toLocaleString()}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Visible before &ldquo;more&rdquo;</dt>
              <dd className="text-foreground font-medium">{PLATFORM_RULES[platform].visibleChars} chars</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Max hashtags</dt>
              <dd className="text-foreground font-medium">{PLATFORM_RULES[platform].maxHashtags}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Truncates at newline</dt>
              <dd className="text-foreground font-medium">{PLATFORM_RULES[platform].truncateAtNewline ? 'Yes' : 'No'}</dd>
            </div>
          </dl>
        )}

        <p className="mt-3 text-[10px] text-muted-foreground/60">
          Last verified: {PLATFORM_RULES.lastVerified}
        </p>
      </CardContent>
    </Card>
  )
}
