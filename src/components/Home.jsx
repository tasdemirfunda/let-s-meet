import EventForm from './EventForm'
import { dayLabel, pad } from '../utils'

export default function Home({ events }) {
  const ids = Object.keys(events).sort((a, b) => events[b].created - events[a].created)
  return (
    <>
      <h1>Buluşalım</h1>
      <p className="muted">
        Etkinlik oluştur, linki arkadaşlarına gönder. Herkes müsait olduğu saatleri
        boyasın, ortak zamanı sayfa bulsun.
      </p>
      <EventForm />
      <section className="card">
        <h2>Etkinlikler</h2>
        {ids.length === 0 && <p className="muted">Henüz etkinlik yok. İlkini yukarıdan oluştur.</p>}
        {ids.map((id) => {
          const e = events[id]
          return (
            <a key={id} className="ev" href={'#' + id}>
              <div>
                <strong>{e.title}</strong>
                <div className="muted">
                  {e.final
                    ? `Kesinleşti: ${dayLabel(e.final.date)} ${pad(e.final.hour)}:00`
                    : `${dayLabel(e.dates[0])} – ${dayLabel(e.dates[e.dates.length - 1])}`}
                </div>
              </div>
              <span>›</span>
            </a>
          )
        })}
      </section>
    </>
  )
}
