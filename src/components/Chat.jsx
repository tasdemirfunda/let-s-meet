import { useEffect, useRef, useState } from 'react'
import { addDoc, collection, limitToLast, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'
import { getPid } from '../utils'
import Avatar from './Avatar'

const pid = getPid()

// Etkinliğe özel sohbet. Mesajlar events/{id}/messages altında tutulur.
export default function Chat({ id, name, setName }) {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [err, setErr] = useState('')
  const box = useRef(null)

  // Son 100 mesajı zamana göre sıralı ve canlı dinle
  useEffect(() => {
    const q = query(collection(db, 'events', id, 'messages'), orderBy('t'), limitToLast(100))
    return onSnapshot(q, (snap) => setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
  }, [id])

  // Yeni mesaj gelince listeyi en alta kaydır
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight
  }, [messages])

  async function send(e) {
    e.preventDefault() // formun sayfayı yenilemesini engelle
    if (!name.trim()) return setErr('Önce adını yaz.')
    if (!text.trim()) return
    try {
      await addDoc(collection(db, 'events', id, 'messages'), {
        name: name.trim(), text: text.trim().slice(0, 500), pid, t: Date.now(),
      })
      setText('')
      setErr('')
    } catch {
      setErr('Mesaj gönderilemedi.')
    }
  }

  const time = (t) => {
    const d = new Date(t)
    const hm = d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    return d.toDateString() === new Date().toDateString()
      ? hm
      : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }) + ' ' + hm
  }

  return (
    <section className="card">
      <h2>Sohbet</h2>
      <div className="chat" ref={box}>
        {messages.length === 0 && <p className="muted">Henüz mesaj yok. Yer, saat ya da fikir yaz.</p>}
        {messages.map((m) => (
          <div key={m.id} className={'msg ' + (m.pid === pid ? 'mine' : '')}>
            {m.pid !== pid && <Avatar name={m.name} size={30} />}
            <div className="body">
              <div className="meta">{m.pid === pid ? 'Sen' : m.name} · {time(m.t)}</div>
              <div className="bubble">{m.text}</div>
            </div>
          </div>
        ))}
      </div>
      {!name.trim() && (
        <>
          <label>Adın</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </>
      )}
      <form className="send" onSubmit={send}>
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={500} placeholder="Mesaj yaz…" />
        <button className="primary">Gönder</button>
      </form>
      {err && <p className="muted">{err}</p>}
    </section>
  )
}
