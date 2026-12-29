import { createFileRoute } from '@tanstack/react-router'
import { DeliveryBlock } from '@/components/delivery-block'
import { ShopCard } from '@/components/shop-card'
import { Map as StreetMap } from '@/lib/monstarx/map'
import { useSite } from '@/lib/site'

export const Route = createFileRoute('/find-us')({ component: FindUsPage })

function FindUsPage() {
  const { shops, contact } = useSite()
  const points = shops.map((shop) => ({
    id: shop.id,
    lat: shop.latitude,
    lon: shop.longitude,
    label: shop.name,
  }))
  return (
    <>
      <section className="hero find-hero">
        <div className="wrap">
          <div className="intro">
            <h1>Hungry in Dadar? You know where to stop.</h1>
            <p className="lead">Three shops, open {contact.hours.toLowerCase()}. Bring whoever’s with you.</p>
          </div>
        </div>
        <img
          className="panorama"
          src="/art/shopfronts.svg"
          alt="The three Balu’s Classic shopfronts in Dadar"
        />
      </section>
      <section className="cream">
        <div className="wrap section">
          <h2 className="sr-only">Our three shops</h2>
          {points.length > 0 && (
            <>
              <div className="location-map">
                <StreetMap markers={points} fit={points} className="h-full w-full" />
              </div>
              <p className="small">
                Pins show the approximate locations. Use Get directions for each shop’s address.
              </p>
            </>
          )}
          <div className="shops">
            {shops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} full />
            ))}
          </div>
        </div>
      </section>
      <DeliveryBlock page="find" />
    </>
  )
}
