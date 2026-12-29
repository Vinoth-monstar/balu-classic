import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { WhatsAppButton, buttonBase, outlineButton } from '@/components/buttons'
import { DeliveryBlock } from '@/components/delivery-block'
import { Picture } from '@/components/picture'
import { Price } from '@/components/price'
import { ShopCard } from '@/components/shop-card'
import { useSite } from '@/lib/site'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/')({ component: Home })

const HERO = 'https://files.monstarx.app/u9oloanbc0/public/images/hero-dadar-street.webp'

function Home() {
  const { categories, greatestHits, shops } = useSite()

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-14 text-center sm:px-6">
        <h1 className="mx-auto max-w-3xl font-display text-4xl leading-tight text-brick sm:text-6xl">
          Pull up a chair. What will you have?
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
          Sandwiches, grills, frankies, pizzas and juices, made just how you like them.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/menu" className={cn(buttonBase, outlineButton)}>
            See the menu
          </Link>
          <WhatsAppButton />
        </div>
        <Picture
          src={HERO}
          alt="Sketch of a Dadar street with a sandwich stall, customers, a taxi and an old cinema"
          eager
          className="mt-10 aspect-video"
        />
      </section>

      <section aria-labelledby="hits-title" className="border-y-2 border-ink bg-mustard/25">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="hits-title" className="font-display text-3xl text-brick sm:text-4xl">
            Balu&rsquo;s greatest hits
          </h2>
          <p className="mt-3 text-lg text-muted">
            The Dadar favourites that have kept people coming back since 1990.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {greatestHits.map((item) => (
              <li key={item.id} className="min-w-0 rounded-3xl border border-line bg-paper p-4 shadow-sm">
                <Picture src={item.imageUrl} alt={item.name} />
                <h3 className="mt-4 font-display text-xl">{item.name}</h3>
                <p className="mt-2 text-muted">{item.description}</p>
                <p className="mt-3">
                  <Price rupees={item.priceRupees} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="feel-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 id="feel-title" className="font-display text-3xl text-brick sm:text-4xl">
          What do you feel like?
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id} className="flex min-w-0 flex-col rounded-3xl border border-line bg-paper p-4 shadow-sm">
              <Picture src={category.imageUrl} alt={category.name} />
              <h3 className="mt-4 font-display text-xl">{category.name}</h3>
              <p className="mt-2 text-muted">{category.blurb}</p>
              <ul className="mt-3 divide-y divide-dashed divide-line">
                {category.items.slice(0, 4).map((item) => (
                  <li key={item.id} className="py-2 font-bold">
                    {item.name}
                  </li>
                ))}
              </ul>
              {category.items.length > 4 ? (
                <p className="text-sm text-muted">plus {category.items.length - 4} more</p>
              ) : null}
              <Link
                to="/menu"
                hash={category.id}
                className="mt-auto inline-flex min-h-11 items-center gap-2 pt-3 font-extrabold text-brick hover:underline"
              >
                See all {category.name.toLowerCase()}
                <ArrowRight className="size-4 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="shops-title" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <h2 id="shops-title" className="font-display text-3xl text-brick sm:text-4xl">
          Pass by, say hello, get a sandwich
        </h2>
        <p className="mt-3 text-lg text-muted">Three shops in Dadar, open every day from morning to night.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {shops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      </section>

      <DeliveryBlock />
    </>
  )
}
