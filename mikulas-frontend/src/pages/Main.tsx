import { Link } from 'react-router-dom'

export function Main() {
  return (
    <div style={{ padding: 20 }}>
      <h1>🎅 Mikulás alkalmazás</h1>
      <p>Válassz az alábbi oldalak közül:</p>
      <ul>
        <li>
          <Link to="/gyerekek">Gyerekek kezelése</Link>
        </li>
        <li>
          <Link to="/ajandekok">Ajándékok kezelése</Link>
        </li>
      </ul>
    </div>
  )
}
