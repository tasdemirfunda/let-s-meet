import { dayLabel, pad } from '../utils'

// Gün x saat tablosu. Hücrelerin rengini ve davranışını dışarıdan alır (props),
// böylece hem "müsaitliğim" hem "ortak sonuç" ekranında kullanılır.
export default function Grid({ ev, cellClass, cellStyle, interactive, onCellClick, ...tableHandlers }) {
  const hours = []
  for (let h = ev.h0; h < ev.h1; h++) hours.push(h)
  return (
    <div className="wrap">
      <table className="grid" {...tableHandlers}>
        <thead>
          <tr>
            <th />
            {ev.dates.map((d) => <th key={d}>{dayLabel(d)}</th>)}
          </tr>
        </thead>
        <tbody>
          {hours.map((h) => (
            <tr key={h}>
              <th>{pad(h)}:00</th>
              {ev.dates.map((d) => {
                const k = `${d}|${h}`
                return (
                  <td
                    key={k}
                    data-k={k}
                    className={`cell ${interactive ? 'live' : ''} ${cellClass?.(k) || ''}`}
                    style={cellStyle?.(k)}
                    onClick={() => onCellClick?.(k)}
                  />
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
