import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { DeliveryBlock, OrderActions } from '@/components/delivery-block'
import { useSite } from '@/lib/site'

export const Route = createFileRoute('/menu')({ component: MenuPage })
type Category = ReturnType<typeof useSite>['categories'][number]

function MenuSection({ category }: { category: Category }) {
  const hasJain = category.items.some((item) => item.jainPriceRupees !== null || item.jain)
  return (
    <details className="menu-category" id={category.id} open>
      <summary>
        <h2>{category.name}</h2>
        {category.imageUrl && <img src={category.imageUrl} alt="" loading="lazy" />}
        <span className="disclosure" aria-hidden="true" />
      </summary>
      {category.blurb && <p className="menu-note">{category.blurb}</p>}
      <table>
        <caption className="sr-only">{category.name} prices in rupees</caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Dish</span>
            </th>
            <th scope="col">Price</th>
            {hasJain && <th scope="col">Jain</th>}
          </tr>
        </thead>
        <tbody>
          {category.items.map((item) => (
            <tr key={item.id}>
              <th scope="row">{item.name}</th>
              <td>{item.priceRupees === null ? 'Ask' : `₹${item.priceRupees}`}</td>
              {hasJain && (
                <td>
                  {item.jainPriceRupees !== null ? `₹${item.jainPriceRupees}` : item.jain ? 'Ask' : '—'}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}

function MenuPage() {
  const { categories } = useSite()
  const [jainOnly, setJainOnly] = useState(false)
  const visible = jainOnly
    ? categories
        .map((category) => ({
          ...category,
          items: category.items.filter((item) => item.jainPriceRupees !== null || item.jain),
        }))
        .filter((category) => category.items.length)
    : categories
  const middle = Math.ceil(visible.length / 2)
  return (
    <>
      <section className="hero menu-hero">
        <div className="wrap menu-intro two">
          <div>
            <h1>
              Everything we make,
              <br />
              all pure veg.
            </h1>
            <p className="lead">
              Order one each, or a few to share. Pure veg, with the same prices at all three shops.
            </p>
            <p className="menu-terms">
              Prices for shop and direct orders. Free delivery on orders of ₹100 or more.
            </p>
            <p className="veg-line">
              <img src="/art/pure-veg.svg" alt="Pure veg" />
              Most sandwiches, grills, pizzas and frankies can be made Jain.
            </p>
            <a href="/download-menu" className="button outline below" download="Balus-Classic-menu.pdf">
              Download the menu (PDF)
            </a>
          </div>
          <div>
            <OrderActions platforms />
            <p className="small">
              WhatsApp opens with a message ready. Add your dishes and address, then send it.
            </p>
          </div>
        </div>
        <img
          className="panorama"
          src="/art/menu-counter.svg"
          alt="Pizza, samosas, a frankie, a grilled sandwich, chutney, fries and juices on the counter"
        />
      </section>
      <section className="paper">
        <div className="wrap menu-content">
          <div className="chips">
            <label>
              <input type="checkbox" checked={jainOnly} onChange={(e) => setJainOnly(e.target.checked)} />
              Show only Jain dishes
            </label>
            {visible.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                onClick={() => document.getElementById(category.id)?.setAttribute('open', '')}
              >
                {category.name}
              </a>
            ))}
          </div>
          <div className="menu-board">
            {[visible.slice(0, middle), visible.slice(middle)].map((column, index) => (
              <div key={index}>
                {column.map((category) => (
                  <MenuSection key={category.id} category={category} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <DeliveryBlock page="menu" />
    </>
  )
}
