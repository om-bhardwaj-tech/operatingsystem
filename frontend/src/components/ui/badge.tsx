import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
const v = cva('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium', {
  variants: { tone: {
    neutral: 'bg-muted text-muted-foreground',
    primary: 'bg-accent text-accent-foreground',
    success: 'bg-success/15 text-success',
    warning: 'bg-warning/20 text-warning',
    danger: 'bg-destructive/15 text-destructive',
  } },
  defaultVariants: { tone: 'neutral' },
})
export const Badge = ({ className, tone, ...p }: HTMLAttributes<HTMLSpanElement> & VariantProps<typeof v>) => (
  <span className={cn(v({ tone }), className)} {...p} />
)
