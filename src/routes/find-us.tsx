import { createFileRoute } from '@tanstack/react-router'
import { DeliveryBlock } from '@/components/delivery-block'
import { Picture } from '@/components/picture'
import { ShopCard } from '@/components/shop-card'
import { Map as StreetMap } from '@/lib/monstarx/map'
import { useSite } from '@/lib/site'

export const Route = createFileRoute('/find-us')({ component: FindUsPage })

const SHOPS_SKETCH = 'https://files.monstarx.app/u9oloanbc0/public/images/find-three-shops.webp'

function FindUsPage() {
  const { shops, contact } = useSite()
  const points = shops.map((shop) => ({ id: shop.id, lat: shop.latitude, lon: shop.longitude, label: shop.name }))

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6">
        <h1 className="max-w-3xl font-display text-4xl text-brick sm:text-5xl">
          Hungry in Dadar? You know where to stop.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Three shops, open {contact.hours.charAt(0).toLowerCase() + contact.hours.slice(1)}. Bring
          whoever&rsquo;s with you.
        </p>
        <Picture
          src={SHOPS_SKETCH}
          alt="Sketch of three shop fronts side by side on a Dadar street"
          eager
          className="mt-8 aspect-video"
        />

        {points.length > 0 ? (
          <div className="mt-8 overflow-hidden rounded-3xl border-2 border-ink/80">
            <StreetMap markers={points} fit={points} className="h-80 w-full sm:h-[28rem]" />
          </div>
        ) : null}
        <p className="mt-2 text-sm text-muted">
          Pins show roughly where each shop is. Use Get directions for the full address.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {shops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} headingLevel="h2" />
          ))}
        </div>
      </div>

      <DeliveryBlock />
    </>
  )
}
