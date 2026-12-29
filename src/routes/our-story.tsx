import { Link, createFileRoute } from '@tanstack/react-router'
import { WhatsAppButton } from '@/components/buttons'
import { DELIVERY_AREA } from '@/lib/site'

export const Route = createFileRoute('/our-story')({ component: OurStoryPage })
const timeline = [
  {
    title: '1990: the stall',
    picture: 'first-stall',
    text: 'Balasaheb Gaikwad came to Mumbai and learned sandwiches working at a food stall. Then he opened his own, on a Dadar pavement.',
  },
  {
    title: 'The corner shop',
    picture: 'corner-shop',
    text: 'People kept coming back, so he rented a shop on that same corner. Then came pizza, grilled sandwiches and juices, so there was more to share.',
  },
  {
    title: 'Today: three shops',
    picture: 'three-shops',
    text: 'Students come with friends, and office workers with colleagues. Brothers and sisters drop in, dads bring the kids, and Jain families are regulars.',
  },
]

function OurStoryPage() {
  return (
    <>
      <section className="hero story-hero">
        <div className="wrap">
          <div className="intro">
            <h1>Same corner, same chutney since 1990</h1>
            <p className="lead">
              Balu started with one stall on the pavement. People came back with their friends, and now there
              are three shops in Dadar.
            </p>
          </div>
        </div>
        <img
          className="panorama"
          src="/art/dadar-1990.svg"
          alt="Customers beside Balu’s first pavement stall in Dadar in 1990"
        />
      </section>
      <section className="orange">
        <img className="border-art" src="/art/dadar-border.svg" alt="" loading="lazy" />
        <div className="wrap section">
          <h2>First a stall, then a shop, then two more</h2>
          <div className="timeline">
            {timeline.map((step) => (
              <figure className="print" key={step.picture}>
                <img src={`/art/${step.picture}.svg`} alt="" loading="lazy" />
                <figcaption>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="chutney">
        <div className="wrap two section">
          <img className="art" src="/art/chutney.svg" alt="" loading="lazy" />
          <div>
            <h2>The recipe is a secret. The cook isn’t.</h2>
            <p className="lead">
              Balu makes every chutney himself, just as he did at the first stall. Ask him what goes in, but
              don’t expect an answer.
            </p>
          </div>
        </div>
      </section>
      <section className="cream">
        <div className="wrap two section">
          <div>
            <h2>It’s still a family shop</h2>
            <p className="lead">
              Say hello when you come by. Balu runs the shops with his brother-in-law Ramchandra Falake and
              his son Rakesh Gaikwad.
            </p>
          </div>
          <img
            className="art"
            src="/art/family.svg"
            alt="Illustration of Balu, Ramchandra and Rakesh at the counter"
            loading="lazy"
          />
        </div>
      </section>
      <section className="paper">
        <div className="wrap two section">
          <img className="art" src="/art/grilled-sandwich.svg" alt="" loading="lazy" />
          <div>
            <h2>Pure veg, and a favourite with Jain families</h2>
            <p className="lead">Most sandwiches, grills, pizzas and frankies can be made Jain.</p>
            <Link className="button dark below" to="/menu">
              See the menu
            </Link>
          </div>
        </div>
      </section>
      <section className="yellow">
        <div className="wrap section callout">
          <h2>Enough reading. Time to eat.</h2>
          <div>
            <WhatsAppButton />
            <p className="small">{DELIVERY_AREA}</p>
          </div>
        </div>
      </section>
    </>
  )
}
