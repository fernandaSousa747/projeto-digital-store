import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Layout from './Layout'
import Section from '../components/Section'
import ProductListing from '../components/ProductListing'
import FilterGroup from '../components/FilterGroup'
import { products, brands, categories, genders, states } from '../data'

const groups = [
  { key: 'brand', title: 'Marca', type: 'checkbox', opts: brands },
  { key: 'category', title: 'Categoria', type: 'checkbox', opts: categories },
  { key: 'gender', title: 'Gênero', type: 'checkbox', opts: genders },
  { key: 'state', title: 'Estado', type: 'radio', opts: states },
]

export default function ProductListingPage() {
  const [params] = useSearchParams()
  const term = (params.get('filter') || '').toLowerCase()
  const [sort, setSort] = useState('asc')
  const [f, setF] = useState({ brand: [], category: [], gender: [], state: [] })

  const change = (type) => (key, v, checked) =>
    setF((p) => ({ ...p, [key]: type === 'radio' ? [v] : checked ? [...p[key], v] : p[key].filter((x) => x !== v) }))

  const list = useMemo(() => {
    const price = (p) => p.priceDiscount ?? p.price
    return products
      .filter((p) => !term || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(term))
      .filter((p) => groups.every((g) => !f[g.key].length || f[g.key].includes(p[g.key])))
      .sort((a, b) => (sort === 'asc' ? price(a) - price(b) : price(b) - price(a)))
  }, [term, f, sort])

  return (
    <Layout>
      <div className="container listing-page">
        <aside className="sidebar">
          <label className="sort">
            Ordenar por
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="asc">Menor preço</option>
              <option value="desc">Maior preço</option>
            </select>
          </label>
          <div className="filters">
            <h3>Filtrar por</h3>
            <hr />
            {groups.map((g) => (
              <FilterGroup key={g.key} name={g.key} title={g.title} inputType={g.type}
                options={g.opts.map((t) => ({ text: t }))} selected={f[g.key]} onChange={change(g.type)} />
            ))}
          </div>
        </aside>
        <div className="results">
          <Section title={`${list.length} produtos encontrados`} titleAlign="left">
            <ProductListing products={list} />
          </Section>
        </div>
      </div>
    </Layout>
  )
}
