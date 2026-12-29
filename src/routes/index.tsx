import { Link, createFileRoute } from '@tanstack/react-router'
import { OrderActions, DeliveryBlock } from '@/components/delivery-block'
import { GOKHALE_LISTING, ShopCard } from '@/components/shop-card'
import { Price } from '@/components/price'
import { useSite } from '@/lib/site'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const { greatestHits, shops, contact } = useSite()
  const order = ['samosa-toast', 'paneer-cheese-grill-sandwich', 'chilly-cheese-toast', 'cheese-garlic-bread']
  const picks = [...greatestHits].sort(
    (a, b) =>
      (order.includes(a.id) ? order.indexOf(a.id) : 4) - (order.includes(b.id) ? order.indexOf(b.id) : 4),
  )
  return (
    <>
      <section className="hero home-hero">
        <div className="wrap home-intro">
          <h1>
            Pull up a chair.
            <br />
            What will you have?
          </h1>
          <img
            className="mobile-sandwich"
            src="/art/sandwich-mobile.svg"
            alt="Balu’s grilled sandwich on the counter in Dadar"
          />
          <p className="veg-intro">
            <img src="/art/pure-veg.svg" alt="Pure veg" />{' '}
            <span>Sandwiches, pizzas, frankies and more. In Dadar since 1990.</span>
          </p>
          <OrderActions />
        </div>
        <img
          className="street"
          src="/art/sandwich-street.svg"
          alt="A veg cheese grill and green chutney, with Balu’s shop and Siddhivinayak temple behind the counter"
          fetchPriority="high"
        />
      </section>
      <section className="cream">
        <div className="wrap section">
          <div className="section-title">
            <h2>Passing by? Stop for a bite.</h2>
            <Link className="button dark" to="/find-us">
              Find us
            </Link>
          </div>
          <p className="lead intro-copy">
            Friends, colleagues, brothers, sisters, dads with kids: everyone comes hungry. Sit down at Gokhale
            Road, or grab a bite at Kamgar Stadium or Dadar East. All three are open{' '}
            {contact.hours.toLowerCase()}.
          </p>
          <div className="shops">
            {shops.map((shop) => (
              <ShopCard shop={shop} key={shop.id} />
            ))}
          </div>
        </div>
      </section>
      {picks.length > 0 && (
        <section className="paper">
          <div className="wrap section">
            <div className="section-title">
              <h2>Not sure what to have? Start here.</h2>
              <Link className="button dark" to="/menu">
                See the full menu
              </Link>
            </div>
            <ul className="picks">
              {picks.map((item) => (
                <li key={item.id}>
                  <Link to="/menu" hash={item.categoryId}>
                    <div className="food-frame">
                      <img
                        src={item.imageUrl || '/art/logo.svg'}
                        className={item.imageUrl ? '' : 'brand-print'}
                        alt=""
                        loading="lazy"
                      />
                    </div>
                    <h3>{item.name}</h3>
                    <Price rupees={item.priceRupees} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <section className="orange">
        <img className="border-art" src="/art/dadar-border.svg" alt="" loading="lazy" />
        <div className="wrap section two">
          <figure className="print">
            <img src="/art/first-stall.svg" alt="Balu’s first pavement stall" loading="lazy" />
          </figure>
          <div>
            <h2>It started with one stall on a Dadar pavement.</h2>
            <p className="lead">
              Balasaheb Gaikwad came to Mumbai in 1990, learned sandwiches at a food stall, and opened his
              own. People kept coming back, and they brought their friends. He still makes the green chutney
              himself.
            </p>
            <Link className="button dark below" to="/our-story">
              Read our story
            </Link>
          </div>
        </div>
      </section>
      <section className="yellow">
        <div className="wrap section two">
          <div>
            <h2>Bringing the whole gang? We feed 50 or more.</h2>
            <p className="lead">
              Birthdays, kitty parties and weddings, with the whole menu to choose from. Just give us five
              days’ notice.
            </p>
            <Link className="button dark below" to="/party-orders">
              Plan a party order
            </Link>
          </div>
          <img className="art" src="/art/party-sandwich.svg" alt="" loading="lazy" />
        </div>
      </section>
      <section className="paper">
        <div className="wrap section review-section">
          <div>
            <h2>What people say on Google</h2>
            <a className="button dark below" href={GOKHALE_LISTING}>
              Read reviews on Google
            </a>
          </div>
          <div className="rating">
            <b>
              4.3 <span aria-hidden="true">★</span>
              <span className="sr-only"> out of five stars</span>
            </b>
            <p>729 Google reviews</p>
            <small>25 December 2026</small>
          </div>
        </div>
      </section>
      <DeliveryBlock page="home" />
    </>
  )
}
