import { useContext, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ApiContext } from '../apiContext'

export function Gyerekek() {
  const { children, gifts, relations, assignGiftToChild, removeGiftFromChild, getGiftIdForChild } = useContext(ApiContext)

  console.log('Gyerekek page - relations:', relations)
  console.log('Gyerekek page - children:', children)
  console.log('Gyerekek page - gifts:', gifts)

  const giftsOptions = useMemo(() => gifts.map((g) => ({ value: String(g.id), label: g.name })), [gifts])

  const getGiftName = (giftId?: number) => {
    if (giftId === undefined) return 'Nincs ajándék'
    return gifts.find((g) => g.id === giftId)?.name ?? 'Ismeretlen ajándék'
  }

  async function handleAssign(childId: number, giftValue: string) {
    if (giftValue === '') return
    await assignGiftToChild(childId, parseInt(giftValue))
  }

  async function handleRemove(childId: number, giftId?: number) {
    await removeGiftFromChild(childId, giftId)
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>👦 Gyerekek</h1>
      <Link to="/">← Vissza</Link>

      {children.length === 0 ? (
        <p>Nincsenek gyerekek.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12 }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ textAlign: 'left', padding: 8, border: '1px solid #ddd' }}>Név</th>
              <th style={{ textAlign: 'left', padding: 8, border: '1px solid #ddd' }}>Helyszín</th>
              <th style={{ textAlign: 'left', padding: 8, border: '1px solid #ddd' }}>Jó gyerek?</th>
              <th style={{ textAlign: 'left', padding: 8, border: '1px solid #ddd' }}>Jelenlegi ajándék</th>
              <th style={{ textAlign: 'left', padding: 8, border: '1px solid #ddd' }}>Művelet</th>
            </tr>
          </thead>
          <tbody>
            {children.map((c) => {
              const giftId = getGiftIdForChild(c.id)
              const giftIdStr = giftId !== undefined ? String(giftId) : ''
              return (
                <tr key={c.id}>
                  <td style={{ padding: 8, border: '1px solid #ddd' }}>{c.name}</td>
                  <td style={{ padding: 8, border: '1px solid #ddd' }}>{c.location}</td>
                  <td style={{ padding: 8, border: '1px solid #ddd' }}>{c.wasGood ? '✅ Igen' : '❌ Nem'}</td>
                  <td style={{ padding: 8, border: '1px solid #ddd' }}>{getGiftName(giftId)}</td>
                  <td style={{ padding: 8, border: '1px solid #ddd' }}>
                    <select value={giftIdStr} onChange={(e) => handleAssign(c.id, e.target.value)} style={{ marginRight: 8 }}>
                      <option value="">Válassz ajándékot…</option>
                      {giftsOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {giftId !== undefined && (
                      <button onClick={() => handleRemove(c.id, giftId)} style={{ background: '#e74c3c', color: '#fff', border: 0, padding: '6px 10px', borderRadius: 4 }}>
                        Ajándék törlése
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}
