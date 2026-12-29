import { Link, createFileRoute } from '@tanstack/react-router'
import { CallButton, WhatsAppButton } from '@/components/buttons'
import { PARTY_MESSAGE, useSite } from '@/lib/site'

export const Route = createFileRoute('/party-orders')({ component: PartyOrdersPage })
const steps = [
  { title: 'Call us', text: 'Tell us the date, the place and how many people are coming.' },
  { title: 'Pick the food', text: 'Choose anything from the menu, Jain options included.' },
  { title: 'Pay an advance', text: 'The advance confirms your order.' },
]

function PartyActions() {
  return (
    <div className="actions">
      <CallButton className="red">Call to plan your party</CallButton>
      <WhatsAppButton className="outline" message={PARTY_MESSAGE}>
        WhatsApp us
      </WhatsAppButton>
    </div>
  )
}
function PartyOrdersPage() {
  const { contact } = useSite()
  return (
    <>
      <section className="hero party-hero">
        <div className="wrap two party-intro">
          <h1>Got 50 people coming? Leave the food to us.</h1>
          <div>
            <p className="lead">
              Birthdays, kitty parties, weddings, or just everyone in one place at last. We take party orders
              for 50 people or more, from the whole menu.
            </p>
            <PartyActions />
          </div>
        </div>
        <img
          className="panorama"
          src="/art/party-table.svg"
          alt="A party table with sandwiches, samosas and juices under marigold garlands"
        />
      </section>
      <section className="paper">
        <div className="wrap section">
          <h2>Here’s how we do it</h2>
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.title}>
                <b aria-hidden="true">{i + 1}</b>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="orange">
        <img className="border-art" src="/art/dadar-border.svg" alt="" loading="lazy" />
        <div className="wrap section two">
          <div>
            <h2>Before you call</h2>
            <p className="lead">Not sure what everyone will eat? Start with the full menu.</p>
            <Link to="/menu" className="button dark below">
              See the menu
            </Link>
          </div>
          <dl className="facts">
            <div>
              <dt>People</dt>
              <dd>50 or more</dd>
            </div>
            <div>
              <dt>Notice</dt>
              <dd>At least five days</dd>
            </div>
            <div>
              <dt>Advance</dt>
              <dd>{contact.partyAdvance || 'Ask us when you call'}</dd>
            </div>
            <div>
              <dt>Menu</dt>
              <dd>The whole menu is available</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="cream">
        <div className="wrap section callout">
          <h2>Picked a date? Give us a call.</h2>
          <PartyActions />
        </div>
      </section>
    </>
  )
}
