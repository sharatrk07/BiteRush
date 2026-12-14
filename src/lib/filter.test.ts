import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { MENU } from '../data/menu'
import credits from '../data/credits.json'
import { filterMenu } from './filter'

const base = { category: 'all', query: '', veg: false, sort: 'popular' as const }

describe('menu', () => {
  it('filters by category, diet and every search word', () => {
    expect(filterMenu(MENU, { ...base, category: 'burger', veg: true }).map((d) => d.id)).toEqual(['veg-burger'])
    expect(filterMenu(MENU, { ...base, query: 'paneer pizza' }).map((d) => d.id)).toEqual(['paneer-pizza'])
    expect(filterMenu(MENU, { ...base, query: 'zzz' })).toEqual([])
  })
  it('sorts by price', () => {
    const prices = filterMenu(MENU, { ...base, sort: 'low' }).map((d) => d.price)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })
  it('has unique ids, and a photo and credit for every dish', () => {
    expect(new Set(MENU.map((d) => d.id)).size).toBe(MENU.length)
    for (const dish of MENU) {
      expect(existsSync(`public/photos/${dish.id}.jpg`), dish.id).toBe(true)
      expect(credits.some((c) => c.id === dish.id), dish.id).toBe(true)
    }
  })
})
