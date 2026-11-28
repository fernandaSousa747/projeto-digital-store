import logo from '../assets/logo.svg'
export default function Logo({ white = false }) {
  return <img className={`logo ${white ? 'logo-white' : ''}`} src={logo} alt="Digital Store" width="253" height="44" />
}
