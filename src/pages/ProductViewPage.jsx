import { useParams, Link } from 'react-router-dom'
import Layout from './Layout'
import Gallery from '../components/Gallery'
import BuyBox from '../components/BuyBox'
import ProductOptions from '../components/ProductOptions'
import Section from '../components/Section'
import ProductListing from '../components/ProductListing'
import { products } from '../data'

const images = [1, 2, 3, 4, 5].map((n) => ({ src: `/produc-image-${n}.jpeg`}))

export default function ProductViewPage() {
  const { id } = useParams()
  const p = products.find((x) => x.id === Number(id))
  if (!p) return <Layout><div className="container"><p style={{ padding: 40 }}>Produto não encontrado. <Link to="/produtos">Ver produtos</Link></p></div></Layout>

  return (
    <Layout>
      <div className="container">
        <div className="product-top">
          <Gallery className="product-gallery" images={images} showThumbs width="700" height="570" radius="4px" />
          <BuyBox {...p}>
            <h5>Tamanho</h5>
            <ProductOptions options={['39', '40', '41', '42', '43']} shape="square" radius="4px" type="text" />
            <h5>Cor</h5>
            <ProductOptions options={['#6FEEFF', '#FF6969', '#5E5E5E', '#6D70B7']} shape="circle" type="color" />
          </BuyBox>
        </div>
        <Section title="Produtos recomendados" titleAlign="left" link={{ text: 'Ver todos', href: '/produtos' }}>
          <ProductListing products={products.filter((x) => x.id !== p.id).slice(0, 4)} />
        </Section>
      </div>
    </Layout>
  )
}
