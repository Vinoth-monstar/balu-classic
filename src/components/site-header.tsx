import { Link, useLocation } from '@tanstack/react-router'
import { CallButton, WhatsAppButton } from './buttons'

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/our-story', label: 'Our story' },
  { to: '/find-us', label: 'Find us' },
  { to: '/party-orders', label: 'Party orders' },
] as const

export function SiteHeader() {
  const pathname = useLocation({ select: (location) => location.pathname })
  const links = NAV.map(({ to, label }) => (
    <Link key={to} to={to} activeOptions={{ exact: true }} activeProps={{ 'aria-current': 'page' }}>
      {label}
    </Link>
  ))
  return (
    <header className="site-header" data-page={pathname}>
      <nav className="wrap top-nav" aria-label="Main">
        <Link className="brand" to="/" aria-label="Balu’s Classic home">
          <span>
            <img src="/art/logo.svg" alt="" width="112" height="63" />
          </span>
          <strong>Balu’s Classic</strong>
        </Link>
        <div className="desktop-links">{links}</div>
        <div className="nav-action">
          {pathname === '/party-orders' ? (
            <CallButton className="red">Call us</CallButton>
          ) : (
            <WhatsAppButton />
          )}
        </div>
        <details className="mobile-pages" key={pathname}>
          <summary>Pages</summary>
          <div
            onClick={(event) => {
              if (event.target instanceof HTMLAnchorElement)
                event.currentTarget.closest('details')?.removeAttribute('open')
            }}
          >
            {links}
          </div>
        </details>
      </nav>
    </header>
  )
}
