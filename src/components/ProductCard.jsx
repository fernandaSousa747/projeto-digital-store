import { Link } from 'react-router-dom'
import { fb, fmt } from '../data'
export default function ProductCard({ id, image, name, price, priceDiscount }) {
  const body = (
    <>
      <img src={image} alt={name} onError={fb} />
      <p className="card-name">{name}</p>
      <p className="card-price">
        {priceDiscount ? <><s>{fmt(price)}</s><strong>{fmt(priceDiscount)}</strong></> : <strong>{fmt(price)}</strong>}
      </p>
    </>
  )
  return id ? <Link className="card" to={`/product/${id}`}>{body}</Link> : <div className="card">{body}</div>
}
