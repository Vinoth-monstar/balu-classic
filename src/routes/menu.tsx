import { Link, createFileRoute } from '@tanstack/react-router'
import { DeliveryBlock } from '@/components/delivery-block'
import { Picture } from '@/components/picture'
import { Price } from '@/components/price'
import { useSite } from '@/lib/site'

export const Route = createFileRoute('/menu')({ component: MenuPage })

function MenuPage() {
  const { categories } = useSite()

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6">
        <h1 className="font-display text-4xl text-brick sm:text-5xl">What do you feel like?</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Sandwiches, grills, frankies, pizzas, juices and hot drinks, all pure veg. Most sandwiches, grills,
          pizzas and frankies can be made Jain, so just ask when you order.
        </p>

        <nav aria-label="Menu sections" className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/menu"
              hash={category.id}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-paper px-4 text-sm font-bold text-ink hover:bg-mustard"
            >
              {category.name}
            </Link>
          ))}
        </nav>

        <div className="mt-10 space-y-8">
          {categories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-title`}
              className="grid scroll-mt-24 gap-6 rounded-3xl border border-line bg-paper p-4 shadow-sm sm:p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
            >
              <div className="min-w-0">
                <Picture src={category.imageUrl} alt={category.name} />
              </div>
              <div className="min-w-0">
                <h2 id={`${category.id}-title`} className="font-display text-2xl text-brick sm:text-3xl">
                  {category.name}
                </h2>
                <p className="mt-2 text-muted">{category.blurb}</p>
                <ul className="mt-4 divide-y divide-dashed divide-line">
                  {category.items.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-4 py-3">
                      <div className="min-w-0 break-words">
                        <h3 className="text-lg font-bold">
                          {item.name}
                          {item.jain ? (
                            <span className="ml-2 rounded-full border border-leaf px-2 py-0.5 text-xs font-extrabold text-leaf">
                              Jain
                            </span>
                          ) : null}
                        </h3>
                        {item.description ? <p className="mt-1 text-sm text-muted">{item.description}</p> : null}
                      </div>
                      <Price rupees={item.priceRupees} />
                    </li>
                  ))}
                  {category.items.length === 0 ? (
                    <li className="py-3 text-muted">Ask at the counter for today&rsquo;s choices.</li>
                  ) : null}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>

      <DeliveryBlock />
    </>
  )
}
