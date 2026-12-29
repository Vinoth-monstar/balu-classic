import { CallButton, WhatsAppButton } from '@/components/buttons'
import { DELIVERY_AREA } from '@/lib/site'

export function DeliveryBlock() {
  return (
    <section aria-labelledby="delivery-title" className="bg-brick text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-center">
        <div className="min-w-0">
          <h2 id="delivery-title" className="font-display text-3xl sm:text-4xl">
            Staying in today?
          </h2>
          <p className="mt-3 text-lg">Then we&rsquo;ll come to you, on our own scooter.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton className="border-2 border-white" />
            <CallButton />
          </div>
        </div>
        <div className="rounded-3xl bg-paper p-6 text-ink">
          <p className="text-lg font-bold">{DELIVERY_AREA}</p>
          <dl className="mt-4 divide-y divide-line">
            <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 py-3">
              <dt className="font-extrabold">Delivery</dt>
              <dd>Free on orders of ₹100 or more</dd>
            </div>
            <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 py-3">
              <dt className="font-extrabold">Payment</dt>
              <dd>Cash, UPI and cards</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
