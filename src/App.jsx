import { useEffect, useState } from 'react'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from './firebase'
import Home from './components/Home'
import EventPage from './components/EventPage'

export default function App() {
  // events: { eventId: {title, dates, ...} }
  const [events, setEvents] = useState({})
  const [loaded, setLoaded] = useState(false)
  // Adres çubuğundaki #e-abc123 kısmı hangi etkinliğin açık olduğunu söyler
  const [route, setRoute] = useState(location.hash.slice(1))

  useEffect(() => {
    const onHash = () => setRoute(location.hash.slice(1))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Firestore'daki etkinlikleri canlı dinle. Veri değişince ekran kendiliğinden güncellenir.
  useEffect(() => {
    const stop = onSnapshot(
      collection(db, 'events'),
      (snap) => {
        const next = {}
        snap.docs.forEach((d) => (next[d.id] = d.data()))
        setEvents(next)
        setLoaded(true)
      },
      () => setLoaded(true)
    )
    return stop // bileşen kapanırken dinlemeyi bırak
  }, [])

  if (!loaded) return <main><p className="muted">Yükleniyor…</p></main>

  const ev = events[route]
  return (
    <main>
      {ev ? <EventPage id={route} ev={ev} /> : <Home events={events} />}
    </main>
  )
}
