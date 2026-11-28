export const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="292" height="321"><rect width="100%" height="100%" fill="#e6e6e6"/><text x="50%" y="50%" fill="#8F8F8F" font-family="sans-serif" font-size="16" text-anchor="middle">Sem imagem</text></svg>')
export const fb = (e) => { e.target.onerror = null; e.target.src = FALLBACK }
export const fmt = (n) => '$' + (Number.isInteger(n) ? n : n.toFixed(2))

export const brands = ['Nike', 'Adidas', 'K-Swiss', 'Puma']
export const categories = ['Tênis', 'Camisetas', 'Calças', 'Bonés']
export const genders = ['Masculino', 'Feminino', 'Unisex']
export const states = ['Novo', 'Usado']

// Ajuste os nomes das imagens conforme a pasta public do repositório base
export const products = Array.from({ length: 12 }, (_, i) => {
  const price = [100, 200, 49.9, 150, 89.9, 300][i % 6]
  const category = categories[Math.floor(i / 3) % 4]
  const brand = brands[i % 4]
  return {
    id: i + 1,
    name: `${category} ${brand} V${i + 1}`,
    brand, category,
    gender: genders[i % 3],
    state: states[i % 2],
    image: `/product-thumb-${(i % 5) + 1}.jpeg`,
    price,
    priceDiscount: i % 3 === 0 ? Math.round(price * 0.7 * 10) / 10 : undefined,
    reference: `REF:${38000000 + i * 111}`,
    stars: (4 + (i % 10) / 10).toFixed(1),
    rating: 50 + i * 13,
    description: 'Produto de alta qualidade, confortável e durável. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  }
})
