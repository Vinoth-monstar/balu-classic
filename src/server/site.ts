import { createServerFn } from '@tanstack/react-start'
import { asc } from 'drizzle-orm'
import { getDb } from '@/lib/db'
import { menuCategories, menuItems, shops, siteSettings } from '@/db/schema'

/** Everything the public pages show. The owner edits these rows in Manage → Admin. */
export const getSite = createServerFn({ method: 'GET' }).handler(async () => {
  const db = await getDb()
  const [categories, menuRows, shopRows, settingRows] = await Promise.all([
    db.select().from(menuCategories).orderBy(asc(menuCategories.position), asc(menuCategories.name)),
    db.select().from(menuItems).orderBy(asc(menuItems.position), asc(menuItems.name)),
    db.select().from(shops).orderBy(asc(shops.position), asc(shops.name)),
    db.select().from(siteSettings),
  ])

  const items = menuRows.filter((item) => !item.archived)
  const setting = (id: string) => settingRows.find((row) => row.id === id)?.value.trim() ?? ''
  const phone = setting('phone') || '93228 66652'

  return {
    categories: categories
      .map((category) => ({
        ...category,
        items: items.filter((item) => item.categoryId === category.id),
      }))
      .filter((category) => category.items.length > 0),
    greatestHits: items.filter((item) => item.greatestHit),
    shops: shopRows,
    contact: {
      phone,
      whatsapp: setting('whatsapp') || phone,
      hours: setting('hours') || 'Every day, 11 am to 11.30 pm',
      fssaiNumber: setting('fssai_number'),
      partyAdvance: setting('party_advance'),
    },
  }
})
