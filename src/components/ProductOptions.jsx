import { useState } from 'react'
export default function ProductOptions({ options = [], radius = '4px', shape = 'square', type = 'text' }) {
  const [sel, setSel] = useState(null)
  return (
    <div className="popts">
      {options.map((o) => {
        const style = shape === 'square' ? { borderRadius: radius } : {}
        if (type === 'color') style.background = o
        return (
          <button key={o} type="button" onClick={() => setSel(o)} style={style}
            className={`popt ${shape} ${sel === o ? 'sel' : ''}`}>
            {type === 'text' ? o : ''}
          </button>
        )
      })}
    </div>
  )
}
