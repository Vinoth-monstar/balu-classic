import type { Shop } from '@/db/schema'
import { useSite } from '@/lib/site'
import { CallButton, WhatsAppButton } from './buttons'

export const GOKHALE_LISTING = 'https://share.google/cNk30byeADrZshvMw'

export function ShopCard({ shop, full = false }: { shop: Shop; full?: boolean }) {
  const { contact } = useSite()
  const directions =
    shop.id === 'gokhale-road'
      ? GOKHALE_LISTING
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.address)}`
  const name = shop.phone.trim() ? 'this shop' : 'main shop'
  return (
    <article className="shop-card" id={shop.id}>
      <h3>{shop.name}</h3>
      <div className="awning" aria-hidden="true"></div>
      <div className="shop-body">
        <strong>{shop.seating}</strong>
        <p>{shop.address}</p>
        {full && (
          <>
            <p>Open {contact.hours.toLowerCase()}</p>
            <strong>{shop.phone || `${contact.phone} (main shop)`}</strong>
          </>
        )}
        <a
          className={`button directions ${full ? 'red' : 'dark'}`}
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions
        </a>
        {full && (
          <>
            <WhatsAppButton
              className="outline"
              number={shop.phone || undefined}
              message={`Hello Balu’s Classic (${shop.name}), `}
            >
              WhatsApp {name}
            </WhatsAppButton>
            <CallButton number={shop.phone || undefined}>Call {name}</CallButton>
          </>
        )}
      </div>
    </article>
  )
}
