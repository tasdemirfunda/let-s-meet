import { colorFor } from '../utils'

// İsmin baş harfini renkli bir daire içinde gösterir
export default function Avatar({ name, size = 28 }) {
  const n = (name || '?').trim()
  return (
    <span className="avatar" title={n}
      style={{ background: colorFor(n), width: size, height: size, fontSize: size * 0.5 }}>
      {n.charAt(0).toLocaleUpperCase('tr-TR')}
    </span>
  )
}
