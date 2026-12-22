import { useCallback, useEffect, useRef, useState } from 'react'
import { collection, doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { getPid } from '../utils'
import MyAvailability from './MyAvailability'
import Results from './Results'
import FinalCard from './FinalCard'
import Chat from './Chat'
import Avatar from './Avatar'

const pid = getPid()

export default function EventPage({ id, ev }) {
  const [tab, setTab] = useState('mine')
  const [avail, setAvail] = useState({})
  const [selected, setSelected] = useState(new Set())
  const [name, setName] = useState(localStorage.getItem('name') || '')
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const initialized = useRef(false)

  // Bu etkinliğin tüm müsaitliklerini canlı dinle
  useEffect(() => {
    initialized.current = false
    const stop = onSnapshot(collection(db, 'events', id, 'avail'), (snap) => {
      const next = {}
      snap.docs.forEach((d) => (next[d.id] = d.data()))
      setAvail(next)
      // İlk açılışta kendi eski seçimlerimizi geri yükle
      if (!initialized.current) {
        initialized.current = true
        if (next[pid]) {
          setSelected(new Set(next[pid].slots || []))
          if (next[pid].name) setName((n) => n || next[pid].name)
        }
      }
    })
    return stop
  }, [id])

  useEffect(() => localStorage.setItem('name', name), [name])

  const save = useCallback(
    async (set) => {
      if (!name.trim()) return setStatus('Kaydetmek için önce adını yaz.')
      try {
        await setDoc(doc(db, 'events', id, 'avail', pid), { name: name.trim(), slots: [...set] })
        setStatus('Kaydedildi')
      } catch {
        setStatus('Kaydedilemedi.')
      }
    },
    [id, name]
  )

  // Etkinlik linkini panoya kopyala
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      prompt('Linki kopyala:', location.href)
    }
  }

  const names = Object.values(avail).map((v) => v.name)

  return (
    <>
      <header className="hero small">
        <a href="#" className="back">← Tüm etkinlikler</a>
        <h1>{ev.title}</h1>
        {ev.desc && <p>{ev.desc}</p>}
        {ev.place && <p className="place">Yer: {ev.place}</p>}
      </header>
      <div className="people-bar">
        <div className="people">
          {names.length === 0 && <span className="muted">Henüz kimse müsaitlik girmedi.</span>}
          {names.map((n, i) => (
            <span className="chip" key={i}><Avatar name={n} size={22} />{n}</span>
          ))}
        </div>
        <button onClick={copyLink}>{copied ? 'Kopyalandı' : 'Linki kopyala'}</button>
      </div>
      {ev.final && <FinalCard id={id} ev={ev} />}
      <div className="tabs">
        <button className={tab === 'mine' ? 'primary' : ''} onClick={() => setTab('mine')}>Müsaitliğim</button>
        <button className={tab === 'all' ? 'primary' : ''} onClick={() => setTab('all')}>Ortak sonuç</button>
        <button className={tab === 'chat' ? 'primary' : ''} onClick={() => setTab('chat')}>Sohbet</button>
      </div>
      {tab === 'mine' && (
        <MyAvailability ev={ev} name={name} setName={setName} selected={selected}
          setSelected={setSelected} onCommit={save} status={status} />
      )}
      {tab === 'all' && <Results id={id} ev={ev} avail={avail} />}
      {tab === 'chat' && <Chat id={id} name={name} setName={setName} />}
    </>
  )
}
