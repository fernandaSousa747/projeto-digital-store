import Layout from './Layout'
import Gallery from '../components/Gallery'
import Section from '../components/Section'
import ProductListing from '../components/ProductListing'
import { products, fb } from '../data'

const slides = [1, 2, 3, 4].map((n) => ({ src: `/home-slide-${n}.jpeg` }))

export default function HomePage() {
  return (
    <Layout>
      <Gallery className="home-gallery" images={slides} width="1440" height="681" />
      <div className="container">
        <Section title="Coleções em destaque" titleAlign="center">
          <div className="collections">
            {[1, 2, 3].map((n) => <img key={n} src={`/collection-${n}.png`} alt={`Coleção ${n}`} onError={fb} />)}
          </div>
        </Section>
        <Section title="Produtos em alta" titleAlign="left" link={{ text: 'Ver todos', href: '/produtos' }}>
          <ProductListing products={products.slice(0, 8)} />
        </Section>
      </div>
    </Layout>
  )
}
