import { doc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { dayLabel, pad, makeIcs, downloadText } from '../utils'

export default function FinalCard({ id, ev }) {
  const f = ev.final
  return (
    <section className="card final">
      <h2>Etkinlik kesinleşti</h2>
      <p><strong>{dayLabel(f.date)}, {pad(f.hour)}:00–{pad(f.hour + f.dur)}:00</strong></p>
      {ev.place && <p className="muted">Yer: {ev.place}</p>}
      <div className="row">
        <button className="primary" onClick={() => downloadText('etkinlik.ics', makeIcs(ev.title, ev.place, f, id))}>
          Takvime ekle (.ics)
        </button>
        <button onClick={() => setDoc(doc(db, 'events', id), { ...ev, final: null })}>Seçimi kaldır</button>
      </div>
    </section>
  )
}
