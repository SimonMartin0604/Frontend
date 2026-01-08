import './App.css'
import { NavLink, Outlet } from 'react-router-dom'

function App() {
  return (
    <div>
      <nav style={{ padding: '10px', background: '#f0f0f0', borderBottom: '2px solid #333' }}>
        <NavLink to="/" style={({ isActive }) => ({ marginRight: '20px', textDecoration: isActive ? 'underline' : 'none' })}>
          Főoldal
        </NavLink>
        <NavLink to="/gyerekek" style={({ isActive }) => ({ marginRight: '20px', textDecoration: isActive ? 'underline' : 'none' })}>
          Gyerekek
        </NavLink>
        <NavLink to="/ajandekok" style={({ isActive }) => ({ marginRight: '20px', textDecoration: isActive ? 'underline' : 'none' })}>
          Ajándékok
        </NavLink>
      </nav>
      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  )
}

export default App
