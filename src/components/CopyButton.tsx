'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Check, Copy } from 'lucide-react'

interface CopyButtonProps {
  text: string
  label?: string
  fullWidth?: boolean
}

export function CopyButton({ text, label = 'Copy', fullWidth = false }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className={fullWidth ? 'w-full min-h-[44px]' : 'min-h-[44px]'}
    >
      {copied ? (
        <Check className="size-4 mr-1.5 text-primary" />
      ) : (
        <Copy className="size-4 mr-1.5" />
      )}
      {copied ? 'Copied!' : label}
    </Button>
  )
}
