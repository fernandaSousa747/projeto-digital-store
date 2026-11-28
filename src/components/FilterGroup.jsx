export default function FilterGroup({ title, inputType = 'checkbox', options = [], name, selected = [], onChange }) {
  return (
    <div className="fg">
      <h4>{title}</h4>
      {options.map((o) => {
        const v = o.value ?? o.text
        return (
          <label key={v}>
            <input type={inputType} name={name} value={v} checked={selected.includes(v)}
              onChange={(e) => onChange && onChange(name, v, e.target.checked)} />
            {o.text}
          </label>
        )
      })}
    </div>
  )
}
