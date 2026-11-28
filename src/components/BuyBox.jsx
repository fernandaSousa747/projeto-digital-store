import { fmt } from '../data'
export default function BuyBox({ name, reference, stars, rating, price, priceDiscount, description, children }) {
  return (
    <div className="buybox">
      <h1>{name}</h1>
      <p className="ref">{reference}</p>
      <div className="rate">
        <span className="stars">{stars} ★</span>
        <span className="rating">({rating} avaliações)</span>
      </div>
      <div className="prices">
        {priceDiscount
          ? <><s>{fmt(price)}</s><strong>{fmt(priceDiscount)}</strong></>
          : <strong>{fmt(price)}</strong>}
      </div>
      <h5>Descrição do produto</h5>
      <p className="desc">{description}</p>
      {children}
      <button className="btn-buy">COMPRAR</button>
    </div>
  )
}
