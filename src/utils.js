// Küçük yardımcı fonksiyonlar (React'e bağlı değil, düz JavaScript)
export const pad = (n) => String(n).padStart(2, '0')
export const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const parse = (s) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const dayLabel = (s) =>
  parse(s).toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' })

// Her tarayıcıya rastgele bir kimlik veriyoruz; müsaitliğin bu kimlikle kaydolur.
export function getPid() {
  let id = localStorage.getItem('pid')
  if (!id) {
    id = 'p' + Math.random().toString(36).slice(2, 10)
    localStorage.setItem('pid', id)
  }
  return id
}

// Takvime eklenebilen .ics dosyası içeriği
export function makeIcs(title, place, f, id) {
  const d = f.date.replace(/-/g, '')
  const t = (h) => `${d}T${pad(h)}0000`
  const clean = (s) => s.replace(/[,;\n]/g, ' ')
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Bulusalim//TR', 'BEGIN:VEVENT',
    `UID:${id}@bulusalim`, `DTSTAMP:${d}T000000`,
    `DTSTART:${t(f.hour)}`, `DTEND:${t(f.hour + f.dur)}`,
    `SUMMARY:${clean(title)}`,
    place ? `LOCATION:${clean(place)}` : '',
    'END:VEVENT', 'END:VCALENDAR',
  ].filter(Boolean).join('\r\n')
}

export function downloadText(filename, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar' }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

// Her isme (ya da kimliğe) sabit bir renk ver: avatar ve etkinlik şeritleri için
const COLORS = ['#6c4cff', '#e6397a', '#e5680f', '#0f9d7f', '#1f7ae0', '#a437d6', '#c2410c', '#0e7490']
export function colorFor(text) {
  let h = 0
  for (const ch of String(text)) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return COLORS[h % COLORS.length]
}
