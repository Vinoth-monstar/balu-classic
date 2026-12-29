import { Link, createFileRoute } from '@tanstack/react-router'
import { CallButton, WhatsAppButton, buttonBase, outlineButton } from '@/components/buttons'
import { PARTY_MESSAGE, useSite } from '@/lib/site'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/party-orders')({ component: PartyOrdersPage })

const STEPS = [
  { title: 'Call us', text: 'Tell us the date, the place and how many people are coming.' },
  { title: 'Pick the food', text: 'Choose anything from the menu, Jain options included.' },
  { title: 'Pay an advance', text: 'The advance confirms your order.' },
]

function PartyOrdersPage() {
  const { contact } = useSite()
  const facts = [
    { label: 'People', value: '50 or more' },
    { label: 'Notice', value: 'At least five days' },
    { label: 'Advance', value: contact.partyAdvance || 'Ask us when you call' },
    { label: 'Menu', value: 'The whole menu is available' },
  ]

  return (
    <>
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-4xl leading-tight text-brick sm:text-5xl">
          Got 50 people coming? Leave the food to us.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
          Birthdays, kitty parties, weddings, or just everyone in one place at last. We take party orders for 50
          people or more, from the whole menu.
        </p>
        <PartyActions />
      </section>

      <section aria-labelledby="how-title" className="border-y-2 border-ink bg-mustard/25">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="how-title" className="font-display text-3xl text-brick sm:text-4xl">
            Here&rsquo;s how we do it
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="min-w-0 rounded-3xl border border-line bg-paper p-6 shadow-sm">
                <span
                  aria-hidden
                  className="flex size-12 items-center justify-center rounded-full bg-brick font-display text-xl text-white"
                >
                  {index + 1}
                </span>
                <h3 className="mt-4 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="before-title" className="mx-auto grid max-w-5xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div className="min-w-0">
          <h2 id="before-title" className="font-display text-3xl text-brick">
            Before you call
          </h2>
          <p className="mt-4 text-lg text-muted">Not sure what everyone will eat? Start with the full menu.</p>
          <Link to="/menu" className={cn(buttonBase, outlineButton, 'mt-5')}>
            See the menu
          </Link>
        </div>
        <table className="w-full min-w-0 self-start overflow-hidden rounded-2xl bg-paper text-left">
          <caption className="sr-only">Party order details</caption>
          <tbody>
            {facts.map((fact) => (
              <tr key={fact.label} className="border-b border-line last:border-0">
                <th scope="row" className="px-4 py-4 align-top font-extrabold">
                  {fact.label}
                </th>
                <td className="px-4 py-4 break-words">{fact.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="date-title" className="bg-brick text-white">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
          <h2 id="date-title" className="font-display text-3xl sm:text-4xl">
            Picked a date? Give us a call.
          </h2>
          <PartyActions />
        </div>
      </section>
    </>
  )
}

function PartyActions() {
  return (
    <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
      <CallButton>Call to plan your party</CallButton>
      <WhatsAppButton message={PARTY_MESSAGE} className="border-2 border-white">
        WhatsApp us
      </WhatsAppButton>
    </div>
  )
}
