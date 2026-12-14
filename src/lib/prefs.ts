import { createStore } from './store'

export type Theme = 'light' | 'dark'
export const themeStore = createStore<Theme>('biterush.theme', 'light', (v): v is Theme => v === 'light' || v === 'dark')

export const wishlistStore = createStore<string[]>('biterush.wishlist', [], (v): v is string[] => Array.isArray(v) && v.every((i) => typeof i === 'string'))

export function toggleWish(id: string) {
  const list = wishlistStore.get()
  wishlistStore.set(list.includes(id) ? list.filter((i) => i !== id) : [id, ...list])
}
