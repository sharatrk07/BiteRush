import type { Dish } from '../data/menu'

export type Sort = 'popular' | 'low' | 'high'

export function filterMenu(menu: Dish[], f: { category: string; query: string; veg: boolean; sort: Sort }): Dish[] {
  const words = f.query.toLowerCase().split(/\s+/).filter(Boolean)
  return menu
    .filter((d) => (f.category === 'all' || d.category === f.category) && (!f.veg || d.veg))
    .filter((d) => words.every((w) => `${d.name} ${d.desc} ${d.category}`.toLowerCase().includes(w)))
    .sort((a, b) => (f.sort === 'low' ? a.price - b.price : f.sort === 'high' ? b.price - a.price : b.popularity - a.popularity))
}
