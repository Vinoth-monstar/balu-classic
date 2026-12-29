import { Link } from '@tanstack/react-router'
import { Logo } from '@/components/logo'
import { NAV } from '@/components/site-header'
import { telHref, useSite, whatsappHref, ORDER_MESSAGE } from '@/lib/site'

export function SiteFooter() {
  const { contact } = useSite()
  const link = 'inline-block py-1 text-cream underline-offset-4 hover:text-mustard hover:underline'

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1.4fr]">
        <div>
          <Logo className="text-mustard" />
          <p className="mt-4 max-w-xs text-lg">Fast food since 1990, the taste says it all</p>
          {contact.fssaiNumber ? <p className="mt-4 text-sm break-words">FSSAI {contact.fssaiNumber}</p> : null}
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className={link}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ul className="space-y-1">
          <li className="py-1">{contact.hours}</li>
          <li>
            <a className={link} href={whatsappHref(contact.whatsapp, ORDER_MESSAGE)} target="_blank" rel="noopener noreferrer">
              WhatsApp {contact.whatsapp}
            </a>
          </li>
          <li>
            <a className={link} href={telHref(contact.phone)}>
              Call {contact.phone}
            </a>
          </li>
          <li className="py-1">Cash, UPI and cards</li>
        </ul>
      </div>
    </footer>
  )
}
