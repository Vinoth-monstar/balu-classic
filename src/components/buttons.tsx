import type { ReactNode } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { ORDER_MESSAGE, telHref, useSite, whatsappHref } from '@/lib/site'

type ButtonProps = { children?: ReactNode; number?: string; className?: string }

export function WhatsAppButton({
  children = 'Order on WhatsApp',
  number,
  message = ORDER_MESSAGE,
  className = 'whatsapp',
}: ButtonProps & { message?: string }) {
  const { contact } = useSite()
  return (
    <a
      className={`button ${className}`}
      href={whatsappHref(number || contact.whatsapp, message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle aria-hidden="true" />
      {children}
    </a>
  )
}

export function CallButton({ children = 'Call to order', number, className = 'outline' }: ButtonProps) {
  const { contact } = useSite()
  return (
    <a className={`button ${className}`} href={telHref(number || contact.phone)}>
      <Phone aria-hidden="true" />
      {children}
    </a>
  )
}
