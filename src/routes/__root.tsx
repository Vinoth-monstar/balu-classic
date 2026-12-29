import type { ReactNode } from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { seoConfig, seoHead } from '@/lib/monstarx/seo'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { getSite } from '@/server/site'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  // Titles, descriptions, social cards and structured data for every page come from the SEO/GEO tab
  // (src/seo.config.ts). A page that wants its own title sets head() in its own route file.
  head: (ctx) => {
    const seo = seoHead(ctx)
    return {
      ...seo,
      links: [
        ...seo.links,
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Karla:wght@400..800&display=swap',
        },
        { rel: 'stylesheet', href: appCss },
      ],
    }
  },
  loader: () => getSite(),
  staleTime: 30_000,
  shellComponent: RootDocument,
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang={seoConfig.locale || 'en'}>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-cream text-ink antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootLayout() {
  return (
    <>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}

function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-8 text-center">
      <div>
        <h1 className="font-display text-3xl text-brick">Page not found</h1>
        <p className="mt-2 text-muted">The page you are looking for does not exist.</p>
      </div>
    </div>
  )
}
