import { useState } from 'react'
import { fb } from '../data'

const px = (v) => (/^\d+$/.test(String(v)) ? `${v}px` : v)

export default function Gallery({ images = [], width = '100%', height = 'auto', radius = '0', showThumbs = false, className = '' }) {
  const [i, setI] = useState(0)
  return (
    <div className={`gallery ${className}`} style={{ '--w': px(width), '--h': px(height), '--r': radius }}>
      <div className="g-view">
        <div className="g-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {images.map((im, k) => <img key={k} src={im.src} alt={`Imagem ${k + 1}`} onError={fb} />)}
        </div>
        <button className="g-arrow left" disabled={i === 0} onClick={() => setI(i - 1)} aria-label="Anterior">‹</button>
        <button className="g-arrow right" disabled={i === images.length - 1} onClick={() => setI(i + 1)} aria-label="Próxima">›</button>
      </div>
      {showThumbs && (
        <div className="g-thumbs">
          {images.map((im, k) => (
            <img key={k} src={im.src} alt="" className={k === i ? 'sel' : ''} style={{ borderRadius: radius }} onClick={() => setI(k)} onError={fb} />
          ))}
        </div>
      )}
    </div>
  )
}
