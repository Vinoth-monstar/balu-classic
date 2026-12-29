import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { CallButton, WhatsAppButton, buttonBase, outlineButton } from '@/components/buttons'
import { Picture } from '@/components/picture'
import type { Shop } from '@/db/schema'
import { useSite } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ShopCard({ shop, headingLevel = 'h3' }: { shop: Shop; headingLevel?: 'h2' | 'h3' }) {
  const { contact } = useSite()
  const Heading = headingLevel
  const number = shop.phone.trim() || contact.phone
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Balu's Classic, ${shop.address}`)}`

  return (
    <article id={shop.id} className="flex min-w-0 scroll-mt-24 flex-col rounded-3xl border border-line bg-paper p-4 shadow-sm">
      <Picture src={shop.imageUrl} alt={`Sketch of the ${shop.name} shop`} />
      <Heading className="mt-4 font-display text-2xl text-brick">{shop.name}</Heading>
      {shop.seating ? (
        <p className="mt-2 w-fit rounded-full bg-mustard px-3 py-1 text-sm font-bold text-ink">{shop.seating}</p>
      ) : null}
      <ul className="mt-4 space-y-2 text-muted">
        <li className="flex gap-2">
          <MapPin className="mt-1 size-4 shrink-0" aria-hidden />
          <span className="min-w-0">{shop.address}</span>
        </li>
        <li className="flex gap-2">
          <Clock className="mt-1 size-4 shrink-0" aria-hidden />
          <span>Open {contact.hours.charAt(0).toLowerCase() + contact.hours.slice(1)}</span>
        </li>
        <li className="flex gap-2">
          <Phone className="mt-1 size-4 shrink-0" aria-hidden />
          <span>
            {number}
            {!shop.phone.trim() ? ' (main number)' : ''}
          </span>
        </li>
      </ul>
      <div className="mt-auto flex flex-col gap-2 pt-5">
        <a href={directions} target="_blank" rel="noopener noreferrer" className={cn(buttonBase, outlineButton)}>
          <Navigation className="size-5 shrink-0" aria-hidden />
          Get directions
        </a>
        <WhatsAppButton number={shop.phone.trim() || undefined} message={`Hello Balu's Classic (${shop.name}), `}>
          WhatsApp this shop
        </WhatsAppButton>
        <CallButton number={number}>Call this shop</CallButton>
      </div>
    </article>
  )
}
