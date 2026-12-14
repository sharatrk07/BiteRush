import { useSearchParams } from 'react-router-dom'
import { Empty } from '../components/Bits'
import { DishCard } from '../components/DishCard'
import { CATEGORIES, MENU } from '../data/menu'
import { filterMenu, type Sort } from '../lib/filter'

export default function Menu() {
  const [params, setParams] = useSearchParams()
  const category = params.get('c') ?? 'all'
  const query = params.get('q') ?? ''
  const veg = params.get('veg') === '1'
  const sort = (params.get('sort') ?? 'popular') as Sort
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  const dishes = filterMenu(MENU, { category, query, veg, sort })

  return (
    <>
      <h1 className="page">Our menu</h1>
      <div className="toolbar">
        <div className="chips">
          <button className={`chip${category === 'all' ? ' on' : ''}`} onClick={() => set('c', '')}>All</button>
          {CATEGORIES.map((c) => <button key={c.id} className={`chip${category === c.id ? ' on' : ''}`} onClick={() => set('c', c.id)}>{c.icon} {c.label}</button>)}
        </div>
        <div className="row">
          <input className="inp" type="search" value={query} onChange={(e) => set('q', e.target.value)} placeholder="Search dishes" aria-label="Search the menu" />
          <label className="chip"><input type="checkbox" checked={veg} onChange={(e) => set('veg', e.target.checked ? '1' : '')} /> Veg only</label>
          <select className="chip" value={sort} onChange={(e) => set('sort', e.target.value === 'popular' ? '' : e.target.value)} aria-label="Sort dishes">
            <option value="popular">Most popular</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>
      {dishes.length ? <div className="grid">{dishes.map((d) => <DishCard key={d.id} dish={d} />)}</div> : <Empty icon="🔎" title="No dishes match"><button className="btn" onClick={() => setParams({})}>Clear filters</button></Empty>}
    </>
  )
}
