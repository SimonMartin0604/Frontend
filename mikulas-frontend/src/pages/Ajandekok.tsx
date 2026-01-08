import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { ApiContext } from '../apiContext'

export function Ajandekok() {
  const { gifts, createGift, deleteGift } = useContext(ApiContext)
  const [name, setName] = useState('')
  const [material, setMaterial] = useState('')
  const [wheight, setWheight] = useState<string>('')
  const [busy, setBusy] = useState(false)

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !material.trim() || wheight === '') return alert('Minden mező kötelező')
    setBusy(true)
    try {
      await createGift(name, material, Number(wheight))
      setName('')
      setMaterial('')
      setWheight('')
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete(id: number, giftName: string) {
    if (!confirm(`Töröljem ezt az ajándékot: ${giftName}?`)) return
    await deleteGift(id)
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>🎁 Ajándékok</h1>
      <Link to="/">← Vissza</Link>

      <div style={{ marginTop: 20, padding: 16, background: '#fafafa', borderRadius: 8 }}>
        <h2>Új ajándék</h2>
        <form onSubmit={handleCreate}>
          <div style={{ marginBottom: 8 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Név</label>
            <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: 8 }} />
          </div>
          <div style={{ marginBottom: 8 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Anyag</label>
            <input value={material} onChange={(e) => setMaterial(e.target.value)} style={{ width: '100%', padding: 8 }} />
          </div>
          <div style={{ marginBottom: 8 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Súly (wheight)</label>
            <input type="number" step="0.01" value={wheight} onChange={(e) => setWheight(e.target.value)} style={{ width: '100%', padding: 8 }} />
          </div>
          <button type="submit" disabled={busy} style={{ padding: '8px 12px', background: '#2ecc71', color: '#fff', border: 0, borderRadius: 4 }}>
            {busy ? 'Létrehozás…' : 'Létrehozás'}
          </button>
        </form>
      </div>

      <h2 style={{ marginTop: 24 }}>Lista</h2>
      {gifts.length === 0 ? (
        <p>Még nincsenek ajándékok.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12 }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ textAlign: 'left', padding: 8, border: '1px solid #ddd' }}>Név</th>
              <th style={{ textAlign: 'left', padding: 8, border: '1px solid #ddd' }}>Anyag</th>
              <th style={{ textAlign: 'left', padding: 8, border: '1px solid #ddd' }}>Súly</th>
              <th style={{ textAlign: 'left', padding: 8, border: '1px solid #ddd' }}>Művelet</th>
            </tr>
          </thead>
          <tbody>
            {gifts.map((g) => (
              <tr key={g.id}>
                <td style={{ padding: 8, border: '1px solid #ddd' }}>{g.name}</td>
                <td style={{ padding: 8, border: '1px solid #ddd' }}>{g.material}</td>
                <td style={{ padding: 8, border: '1px solid #ddd' }}>{g.wheight}</td>
                <td style={{ padding: 8, border: '1px solid #ddd' }}>
                  <button onClick={() => handleDelete(g.id, g.name)} style={{ background: '#e74c3c', color: '#fff', border: 0, padding: '6px 10px', borderRadius: 4 }}>
                    Törlés
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
