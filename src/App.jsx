import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductListingPage from './pages/ProductListingPage'
import ProductViewPage from './pages/ProductViewPage'

// o README usa /products e /produtos: aceitamos os dois
const ToProdutos = () => {
  const { search } = useLocation()
  return <Navigate to={`/produtos${search}`} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/produtos" element={<ProductListingPage />} />
      <Route path="/products" element={<ToProdutos />} />
      <Route path="/product/:id" element={<ProductViewPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
