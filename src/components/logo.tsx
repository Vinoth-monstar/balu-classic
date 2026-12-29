import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex flex-col leading-none', className)}>
      <span className="font-display text-2xl whitespace-nowrap">Balu&rsquo;s</span>
      <span className="mt-0.5 text-[0.7rem] font-extrabold tracking-[0.42em] uppercase">Classic</span>
    </span>
  )
}
