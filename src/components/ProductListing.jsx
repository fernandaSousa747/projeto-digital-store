import ProductCard from './ProductCard'
export default function ProductListing({ products = [] }) {
  return (
    <div className="listing">
      {products.map((p) => <ProductCard key={p.id ?? p.name} {...p} />)}
    </div>
  )
}
