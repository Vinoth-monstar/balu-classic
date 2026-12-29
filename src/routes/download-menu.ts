import { createFileRoute } from '@tanstack/react-router'

// A text asset preserves the original PDF across MonstarX's text-only GitHub sync.
export const Route = createFileRoute('/download-menu')({
  server: {
    handlers: {
      GET: async () => {
        const { default: encoded } = await import('@/assets/printed-menu.txt?raw')
        const pdf = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0))
        return new Response(pdf, {
          headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'attachment; filename="Balus-Classic-menu.pdf"',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
