/** Show a shop link only when a working HTTPS storefront has been configured. */
const shop = process.env.NEXT_PUBLIC_BIBLESTEM_THREADS_URL?.trim()
export const BIBLESTEM_THREADS_URL =
  shop && URL.canParse(shop) && new URL(shop).protocol === 'https:' ? shop : undefined
