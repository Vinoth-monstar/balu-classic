import { getRouteApi } from '@tanstack/react-router'

const root = getRouteApi('__root__')

/** Menu, shops and contact details, loaded once by the root route. */
export function useSite() {
  return root.useLoaderData()
}

/** Indian mobile numbers are stored as typed; add the country code for links. */
function internationalNumber(number: string) {
  const digits = number.replace(/\D/g, '').replace(/^0+/, '')
  return digits.length === 10 ? `91${digits}` : digits
}

export function telHref(number: string) {
  return `tel:+${internationalNumber(number)}`
}

export function whatsappHref(number: string, message: string) {
  return `https://wa.me/${internationalNumber(number)}?text=${encodeURIComponent(message)}`
}

export const ORDER_MESSAGE = "Hello Balu's Classic, I'd like to order:\n\n\nMy address:"

export const PARTY_MESSAGE =
  "Hello Balu's Classic, I'd like to plan a party order.\nDate:\nPlace:\nNumber of people:"

export const DELIVERY_AREA = 'We deliver within 2 km of Dadar West, but not in Dadar East.'
