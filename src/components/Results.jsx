import { useMemo, useState } from 'react'
import { doc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import Grid from './Grid'
import { dayLabel, pad } from '../utils'
import Avatar from './Avatar'

export default function Results({ id, ev, avail }) {
  const [dur, setDur] = useState(2)
  const [who, setWho] = useState('Bir hücreye dokun: kimler müsait görürsün.')

  // avail: { kişiId: {name, slots:[...]} }  ->  [{name, set}]
  const people = useMemo(
    () => Object.values(avail).map((v) => ({ name: v.name, set: new Set(v.slots || []) })),
    [avail]
  )
  const total = people.length

  // Seçilen süre boyunca herkesin müsait olduğu pencereleri bul
  const wins = useMemo(() => {
    const out = []
    ev.dates.forEach((d) => {
      for (let s = ev.h0; s + dur <= ev.h1; s++) {
        const names = people
          .filter((p) => Array.from({ length: dur }, (_, i) => `${d}|${s + i}`).every((k) => p.set.has(k)))
          .map((p) => p.name)
        if (names.length) out.push({ d, s, names })
      }
    })
    return out.sort((a, b) => b.names.length - a.names.length || a.d.localeCompare(b.d) || a.s - b.s)
  }, [people, dur, ev])

  const cellStyle = (k) => {
    const c = people.filter((p) => p.set.has(k)).length
    if (!c) return undefined
    return { background: `rgba(var(--accent-rgb), ${(0.15 + (0.85 * c) / total).toFixed(2)})`, borderColor: 'transparent' }
  }

  function showWho(k) {
    const yes = people.filter((p) => p.set.has(k)).map((p) => p.name)
    const no = people.filter((p) => !p.set.has(k)).map((p) => p.name)
    const [d, h] = k.split('|')
    setWho(`${dayLabel(d)} ${pad(+h)}:00 → müsait: ${yes.join(', ') || 'kimse'}${no.length ? ' · değil: ' + no.join(', ') : ''}`)
  }

  // Etkinliği kesinleştir: Firestore'daki etkinlik belgesini güncelle
  const finalize = (w) =>
    setDoc(doc(db, 'events', id), { ...ev, final: { date: w.d, hour: w.s, dur } })

  return (
    <section className="card">
      <h2>Ortak sonuç ({total} kişi)</h2>
      <p className="muted">Koyu hücre = daha çok kişi müsait.</p>
      <Grid ev={ev} cellStyle={cellStyle} onCellClick={showWho} />
      <p className="muted">{who}</p>

      <h2>En uygun zamanlar</h2>
      <label>Etkinlik süresi</label>
      <select value={dur} onChange={(e) => setDur(+e.target.value)}>
        {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} saat</option>)}
      </select>
      {total === 0 && <p className="muted">Henüz kimse müsaitlik girmedi. Linki paylaş.</p>}
      {total > 0 && wins.length === 0 && <p className="muted">Bu süre için ortak boş zaman yok. Daha kısa bir süre dene.</p>}
      {wins.slice(0, 6).map((w) => (
        <div key={w.d + w.s} className="slot">
          <div>
            <strong>{dayLabel(w.d)}, {pad(w.s)}:00–{pad(w.s + dur)}:00</strong>
            <div className="people">{w.names.map((n, i) => <Avatar key={i} name={n} size={22} />)}<span className="muted">{w.names.join(', ')}</span></div>
          </div>
          <span className="badge">{w.names.length}/{total}</span>
          <button className="primary" onClick={() => finalize(w)}>Seç</button>
        </div>
      ))}
    </section>
  )
}
