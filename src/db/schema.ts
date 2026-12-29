// Drizzle schema for this app's database (SQLite: MonstarX-managed in previews, Cloudflare D1 in
// production). Define tables here and create them with a migration; the auth tables below are
// created for every app automatically.
import { integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export * from './auth-schema'

export const menuCategories = sqliteTable('menu_categories', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  blurb: text('blurb').notNull().default(''),
  imageUrl: text('image_url').notNull().default(''),
  position: integer('position').notNull().default(0),
})

export const menuItems = sqliteTable('menu_items', {
  id: text('id').primaryKey(),
  categoryId: text('category_id').notNull(),
  name: text('name').notNull(),
  description: text('description').notNull().default(''),
  priceRupees: integer('price_rupees'),
  jainPriceRupees: integer('jain_price_rupees'),
  archived: integer('archived', { mode: 'boolean' }),
  jain: integer('jain', { mode: 'boolean' }).notNull().default(false),
  greatestHit: integer('greatest_hit', { mode: 'boolean' }).notNull().default(false),
  imageUrl: text('image_url').notNull().default(''),
  position: integer('position').notNull().default(0),
})

export const shops = sqliteTable('shops', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  seating: text('seating').notNull().default(''),
  address: text('address').notNull(),
  phone: text('phone').notNull().default(''),
  latitude: real('latitude').notNull(),
  longitude: real('longitude').notNull(),
  imageUrl: text('image_url').notNull().default(''),
  position: integer('position').notNull().default(0),
})

export const siteSettings = sqliteTable('site_settings', {
  id: text('id').primaryKey(),
  value: text('value').notNull().default(''),
})

export type MenuCategory = typeof menuCategories.$inferSelect
export type MenuItem = typeof menuItems.$inferSelect
export type Shop = typeof shops.$inferSelect
