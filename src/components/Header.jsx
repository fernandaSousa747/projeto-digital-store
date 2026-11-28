import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Logo from './Logo'

const links = [
  { to: '/', text: 'Home' },
  { to: '/produtos', text: 'Produtos' },
  { to: '/categorias', text: 'Categorias' },
  { to: '/pedidos', text: 'Meus Pedidos' },
]

export default function Header() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const search = () => navigate(`/produtos?filter=${encodeURIComponent(q.trim())}`)

  return (
    <header className="header">
      <div className="container">
        <div className="header-top">
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
          <Link to="/"><Logo /></Link>
          <div className="search">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && search()}
              placeholder="Pesquisar produto..."
            />
            <button onClick={search} aria-label="Buscar">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            </button>
          </div>
          <div className={`extras ${open ? 'open' : ''}`}>
            <a className="signup" href="#cadastro">Cadastre-se</a>
            <a className="btn-login" href="#entrar">Entrar</a>
          </div>
          <span className="cart" aria-label="Carrinho">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C92071" strokeWidth="2"><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8a3 3 0 016 0" /></svg>
          </span>
        </div>
        <nav className={`nav ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>{l.text}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
