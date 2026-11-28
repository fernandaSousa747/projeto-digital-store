import { Link } from 'react-router-dom'
export default function Section({ title, titleAlign = 'left', link, children }) {
  return (
    <section className="section">
      <div className={`section-head ${titleAlign}`}>
        <h2>{title}</h2>
        {link && (link.href.startsWith('/')
          ? <Link to={link.href}>{link.text} →</Link>
          : <a href={link.href}>{link.text} →</a>)}
      </div>
      {children}
    </section>
  )
}
