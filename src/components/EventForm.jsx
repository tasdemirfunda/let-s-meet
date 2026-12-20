import { useState } from 'react'
import { doc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { iso, parse, pad } from '../utils'

export default function EventForm() {
  // Formdaki her alan için bir state. "Controlled input": değer state'ten gelir, değişince state güncellenir.
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [place, setPlace] = useState('')
  const [start, setStart] = useState(iso(new Date()))
  const [days, setDays] = useState(7)
  const [h0, setH0] = useState(10)
  const [h1, setH1] = useState(23)
  const [msg, setMsg] = useState('')

  async function create() {
    if (!title.trim()) return setMsg('Etkinlik adı yaz.')
    if (h1 <= h0) return setMsg('Bitiş saati başlangıçtan sonra olmalı.')
    const dates = []
    const c = parse(start)
    for (let i = 0; i < days; i++) {
      dates.push(iso(c))
      c.setDate(c.getDate() + 1)
    }
    const id = 'e-' + Math.random().toString(36).slice(2, 9)
    try {
      await setDoc(doc(db, 'events', id), {
        title: title.trim(), desc: desc.trim(), place: place.trim(),
        dates, h0, h1, final: null, created: Date.now(),
      })
      location.hash = id // yeni etkinliğe git
    } catch (e) {
      setMsg('Kaydedilemedi: ' + e.message)
    }
  }

  const hours = (from, to) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i).map((h) => (
      <option key={h} value={h}>{pad(h)}:00</option>
    ))

  return (
    <section className="card">
      <h2>Yeni etkinlik</h2>
      <label>Ad</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Cumartesi akşam yemeği" />
      <label>Açıklama</label>
      <textarea rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} />
      <label>Yer</label>
      <input value={place} onChange={(e) => setPlace(e.target.value)} />
      <div className="row">
        <div>
          <label>İlk gün</label>
          <input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div>
          <label>Kaç gün</label>
          <select value={days} onChange={(e) => setDays(+e.target.value)}>
            {[3, 5, 7, 10, 14].map((n) => <option key={n} value={n}>{n} gün</option>)}
          </select>
        </div>
      </div>
      <div className="row">
        <div>
          <label>Saat aralığı: başlangıç</label>
          <select value={h0} onChange={(e) => setH0(+e.target.value)}>{hours(0, 23)}</select>
        </div>
        <div>
          <label>Bitiş</label>
          <select value={h1} onChange={(e) => setH1(+e.target.value)}>{hours(1, 24)}</select>
        </div>
      </div>
      <button className="primary" onClick={create}>Etkinliği oluştur</button>
      {msg && <p className="muted">{msg}</p>}
    </section>
  )
}
