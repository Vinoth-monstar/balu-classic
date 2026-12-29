import { useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { CallButton, WhatsAppButton } from '@/components/buttons'

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/our-story', label: 'Our story' },
  { to: '/find-us', label: 'Find us' },
  { to: '/party-orders', label: 'Party orders' },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = useLocation({ select: (location) => location.pathname })
  const compact = 'min-h-11 px-4 py-2 text-sm'

  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link to="/" className="text-brick" onClick={() => setOpen(false)} aria-label="Balu's Classic home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="border-b-4 py-1 font-bold"
              activeProps={{ className: 'border-mustard text-brick' }}
              inactiveProps={{ className: 'border-transparent text-ink hover:text-brick' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {pathname === '/party-orders' ? (
            <CallButton className={compact}>Call us</CallButton>
          ) : (
            <WhatsAppButton className={compact}>
              <span className="hidden min-[430px]:inline">Order on WhatsApp</span>
              <span className="min-[430px]:hidden">Order</span>
            </WhatsAppButton>
          )}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line px-4 py-2 lg:hidden">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-lg font-bold"
              activeProps={{ className: 'bg-mustard text-ink' }}
              inactiveProps={{ className: 'text-ink hover:bg-paper' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
