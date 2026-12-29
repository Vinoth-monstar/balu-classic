import type { ReactNode } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ORDER_MESSAGE, telHref, useSite, whatsappHref } from '@/lib/site'

export const buttonBase =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-base font-bold transition-colors'
export const outlineButton = 'border-2 border-ink bg-paper text-ink hover:bg-mustard hover:text-ink'

export function WhatsAppButton({
  children = 'Order on WhatsApp',
  message = ORDER_MESSAGE,
  number,
  className,
}: {
  children?: ReactNode
  message?: string
  number?: string
  className?: string
}) {
  const { contact } = useSite()
  return (
    <a
      href={whatsappHref(number || contact.whatsapp, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonBase, 'bg-leaf text-white hover:bg-leaf-dark hover:text-white', className)}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden />
      {children}
    </a>
  )
}

export function CallButton({
  children = 'Call to order',
  number,
  className,
}: {
  children?: ReactNode
  number?: string
  className?: string
}) {
  const { contact } = useSite()
  return (
    <a href={telHref(number || contact.phone)} className={cn(buttonBase, outlineButton, className)}>
      <Phone className="size-5 shrink-0" aria-hidden />
      {children}
    </a>
  )
}
