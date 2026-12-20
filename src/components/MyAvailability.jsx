import { useEffect, useRef } from 'react'
import Grid from './Grid'

// Boyayarak müsait saatleri seçme. Fare ya da parmakla sürükleyerek çoklu seçim yapılır.
export default function MyAvailability({ ev, name, setName, selected, setSelected, onCommit, status }) {
  const mode = useRef(null)       // 'on' (boyuyor) | 'off' (siliyor) | null (sürüklemiyor)
  const working = useRef(selected) // sürükleme sırasında güncel küme

  // Parmak/fare bırakılınca kaydet
  useEffect(() => {
    const up = () => {
      if (mode.current) {
        mode.current = null
        onCommit(working.current)
      }
    }
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [onCommit])

  function paint(td) {
    const k = td?.dataset?.k
    if (!k || !mode.current) return
    const next = new Set(working.current)
    mode.current === 'on' ? next.add(k) : next.delete(k)
    working.current = next
    setSelected(next)
  }

  const handlers = {
    onPointerDown: (e) => {
      const td = e.target.closest('td.cell')
      if (!td) return
      e.preventDefault()
      working.current = selected
      mode.current = selected.has(td.dataset.k) ? 'off' : 'on'
      paint(td)
    },
    onPointerMove: (e) => {
      if (mode.current) paint(document.elementFromPoint(e.clientX, e.clientY)?.closest('td.cell'))
    },
  }

  const all = () => {
    const s = new Set()
    ev.dates.forEach((d) => { for (let h = ev.h0; h < ev.h1; h++) s.add(`${d}|${h}`) })
    setSelected(s); onCommit(s)
  }
  const none = () => { const s = new Set(); setSelected(s); onCommit(s) }

  return (
    <section className="card">
      <h2>Müsait olduğun saatleri boyayla</h2>
      <p className="muted">Adını yaz, sonra hücrelere dokun ya da sürükle. Otomatik kaydolur.</p>
      <label>Adın</label>
      <input value={name} onChange={(e) => setName(e.target.value)} onBlur={() => onCommit(selected)} />
      <Grid ev={ev} interactive cellClass={(k) => (selected.has(k) ? 'on' : '')} {...handlers} />
      <div className="row">
        <button onClick={all}>Hepsini seç</button>
        <button onClick={none}>Temizle</button>
      </div>
      <p className="muted">{status}</p>
    </section>
  )
}
