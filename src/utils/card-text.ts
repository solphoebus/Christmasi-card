import { safeDecode } from './safe-decode'
import type { VaraFontOptions } from './vara-text'

export interface ReceivedCardText {
  dedication: string
  message: string
}

const dedication = 'To my dearest love,\nPrincess Kashu'
const messages = {
  tree: 'A tiny post Christmas Christmas Card for you.\nBecause it is always Christmas with you.\nI love you endlessly and there exists no happiness without my beautiful eepi baby in it.',
  sleigh: 'Santa Klaus traversed the entire universe, in his hunt for the most beautiful girl in the universe he finally found Princess Kashu.\nMerry Christmas my precious angel.\nYou are the greatest present anyone could ever have.',
}
const variant = new URLSearchParams(location.search).get('variant') === 'sleigh' ? 'sleigh' : 'tree'

function decodeText(value: unknown) {
  if (typeof value !== 'string') return ''
  try {
    return decodeURIComponent(value).trim()
  } catch {
    return value.trim()
  }
}

export function cardQuery({ dedication, message }: ReceivedCardText) {
  return btoa(
    JSON.stringify({
      dedication: encodeURIComponent(dedication),
      message: encodeURIComponent(message),
    }),
  )
}

function readCardQuery(search: string) {
  // Apps like Facebook append their own parameters (&fbclid=…) after the card data.
  return safeDecode<Partial<Record<keyof ReceivedCardText, unknown>> | null>(
    search.slice(1).split('&')[0],
    null,
  )
}

if (import.meta.env.DEV) {
  const sample = { dedication: "Papa' & co", message: '100% joy\n+/=?' }
  const decoded = readCardQuery(`?${cardQuery(sample)}&fbclid=x`)
  console.assert(
    decodeText(decoded?.dedication) === sample.dedication &&
      decodeText(decoded?.message) === sample.message,
    'Card link round trip failed',
  )
}

const received = readCardQuery(location.search)

export const currentCardText: ReceivedCardText = {
  dedication:
    decodeText(received?.dedication ?? import.meta.env.VITE_DEDICATION) || dedication,
  message:
    decodeText(received?.message ?? import.meta.env.VITE_MESSAGE) ||
    messages[variant],
}

interface CardPageLayout extends Partial<VaraFontOptions> {
  position: [number, number, number]
  rotation: [number, number, number]
  lineWidth: number
  scale: number
}

export const cardTextLayout = {
  dedication: {
    position: [1.83, 0.02, 0],
    rotation: [-Math.PI / 2, 0, 0],
    lineWidth: 0.01,
    scale: 0.2,
    maxWidth: 6,
    textAlign: 'center',
    center: true,
  },
  message: {
    position: [3.4, -0.02, -2.25],
    rotation: [Math.PI / 2, 0, Math.PI],
    lineWidth: 0.015,
    scale: 0.2,
    maxWidth: 10,
  },
} satisfies Record<keyof ReceivedCardText, CardPageLayout>
