import { CallButton, WhatsAppButton } from './buttons'
import { DELIVERY_AREA } from '@/lib/site'

export function OrderActions({ platforms = false }: { platforms?: boolean }) {
  return (
    <div className="order-actions">
      <div className="actions">
        <WhatsAppButton />
        <CallButton />
      </div>
      <p className="small">{DELIVERY_AREA}</p>
      {platforms && (
        <>
          <div className="also">
            Also on{' '}
            <a
              className="button small-button"
              href="https://www.swiggy.com/city/mumbai/balus-classic-dadar-mahim-dadar-rest50129"
            >
              Swiggy
            </a>
            <a className="button small-button" href="https://www.zomato.com/mumbai/balus-classic-dadar-west">
              Zomato
            </a>
          </div>
          <p className="small">
            Outside this area? Find us on Swiggy and Zomato. Prices and fees on these apps may differ.
          </p>
        </>
      )}
    </div>
  )
}

export function DeliveryBlock({ page }: { page: 'home' | 'menu' | 'find' }) {
  const find = page === 'find'
  const title = { home: 'Can’t come over today?', menu: 'Made up your mind?', find: 'Staying in today?' }[
    page
  ]
  const text = {
    home: 'We’ll bring it to you. Home delivery is free on orders of ₹100 or more.',
    menu: 'Home delivery is free on orders of ₹100 or more. Pay by cash, UPI or card.',
    find: 'Then we’ll come to you, on our own scooter.',
  }[page]
  return (
    <section className="chutney">
      <div className="wrap section two">
        <img className="art" src={find ? '/art/scooter.svg' : '/art/chutney.svg'} alt="" loading="lazy" />
        <div>
          <h2>{title}</h2>
          <p className="lead">{text}</p>
          <OrderActions platforms={!find} />
          {find && (
            <dl className="facts">
              <div>
                <dt>Delivery</dt>
                <dd>Free on orders of ₹100 or more</dd>
              </div>
              <div>
                <dt>Payment</dt>
                <dd>Cash, UPI and cards</dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </section>
  )
}
