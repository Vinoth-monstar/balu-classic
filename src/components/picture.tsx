import { cn } from '@/lib/utils'

/** A sketch in a fixed-ratio frame. Renders nothing when a row has no picture yet. */
export function Picture({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string
  alt: string
  className?: string
  eager?: boolean
}) {
  if (!src) return null
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={cn('aspect-[3/2] w-full rounded-2xl border-2 border-ink/80 bg-paper object-cover', className)}
    />
  )
}
