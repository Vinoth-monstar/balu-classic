import { Link, useLocation } from '@tanstack/react-router'
import { NAV } from './site-header'
import { CallButton, WhatsAppButton } from './buttons'
import { telHref, useSite, whatsappHref, ORDER_MESSAGE, PARTY_MESSAGE } from '@/lib/site'

export function SiteFooter() {
  const { contact } = useSite()
  const party = useLocation({ select: (location) => location.pathname === '/party-orders' })
  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div>
            <strong>Balu’s Classic</strong>
            <span>Fast food since 1990, the taste says it all</span>
            {contact.fssaiNumber && <span>FSSAI {contact.fssaiNumber}</span>}
          </div>
          <nav aria-label="Footer">
            {NAV.map(({ to, label }) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </nav>
          <div>
            <span>{contact.hours}</span>
            <a href={whatsappHref(contact.whatsapp, ORDER_MESSAGE)}>WhatsApp {contact.whatsapp}</a>
            <a href={telHref(contact.phone)}>Call {contact.phone}</a>
            <span>Cash, UPI and cards</span>
          </div>
        </div>
      </footer>
      <div className="mobile-order">
        {party ? (
          <>
            <CallButton className="red">Call</CallButton>
            <WhatsAppButton className="outline" message={PARTY_MESSAGE}>
              WhatsApp
            </WhatsAppButton>
          </>
        ) : (
          <>
            <WhatsAppButton>WhatsApp</WhatsAppButton>
            <CallButton>Call</CallButton>
          </>
        )}
      </div>
    </>
  )
}
