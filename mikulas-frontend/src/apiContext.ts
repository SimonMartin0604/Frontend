import React, { createContext, useState, useEffect } from 'react'
import type { Child, Gift, KidToToy } from './types'

const API_BASE_URL = 'http://localhost:3000'

export interface ApiContextType {
  children: Child[]
  gifts: Gift[]
  relations: KidToToy[]
  createGift: (name: string, material: string, wheight: number) => Promise<void>
  deleteGift: (id: number) => Promise<void>
  assignGiftToChild: (childId: number, giftId: number) => Promise<void>
  removeGiftFromChild: (childId: number, giftId?: number) => Promise<void>
  getGiftIdForChild: (childId: number) => number | undefined
}

const defaultValue: ApiContextType = {
  children: [],
  gifts: [],
  relations: [],
  createGift: async () => {},
  deleteGift: async () => {},
  assignGiftToChild: async () => {},
  removeGiftFromChild: async () => {},
  getGiftIdForChild: () => undefined,
}

export const ApiContext = createContext<ApiContextType>(defaultValue)

export const ApiProvider = ({ children }: { children: React.ReactNode }) => {
  const [childrenList, setChildrenList] = useState<Child[]>([])
  const [gifts, setGifts] = useState<Gift[]>([])
  const [relations, setRelations] = useState<KidToToy[]>([])

  const loadAll = async () => {
    try {
      const [rChildren, rGifts] = await Promise.all([
        fetch(`${API_BASE_URL}/children`),
        fetch(`${API_BASE_URL}/toys`),
      ])
      
      let children: Child[] = []
      if (rChildren.ok) {
        children = await rChildren.json()
        setChildrenList(children)
        console.table(children)
      }
      
      if (rGifts.ok) {
        const giftData = await rGifts.json()
        setGifts(giftData)
        console.table(giftData)
      }

      // Load relations from each child's wishedFor
      const allRelations: KidToToy[] = []
      for (const child of children) {
        try {
          const rChild = await fetch(`${API_BASE_URL}/children/${child.id}`)
          if (rChild.ok) {
            const childDetail = await rChild.json()
            if (childDetail.wishedFor) {
              const gift = childDetail.wishedFor
              allRelations.push({ A: child.id, B: gift.id })
              console.log(`Relation: child ${child.id} -> gift ${gift.id}`)
            }
          }
        } catch (e) {
          console.error(`Error loading child ${child.id}:`, e)
        }
      }
      setRelations(allRelations)
      console.log('All relations:', allRelations)
    } catch (e) {
      console.error('Error:', e)
    }
  }

  useEffect(() => {
    ;(async () => {
      await loadAll()
    })()
  }, [])

  const createGift = async (name: string, material: string, wheight: number) => {
    const res = await fetch(`${API_BASE_URL}/toys`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, material, wheight }),
    })
    if (res.ok) await loadAll()
  }

  const deleteGift = async (id: number) => {
    const res = await fetch(`${API_BASE_URL}/toys/${id}`, { method: 'DELETE' })
    if (res.ok) await loadAll()
  }

  const assignGiftToChild = async (childId: number, giftId: number) => {
    const res = await fetch(`${API_BASE_URL}/children/${childId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        wishedFor: {
          connect: { id: giftId },
        },
      }),
    })
    if (res.ok) {
      console.log(`✅ Gift ${giftId} assigned to child ${childId}`)
      await loadAll()
    } else {
      console.error('Failed to assign gift:', res.status)
    }
  }

  const removeGiftFromChild = async (childId: number, giftId?: number) => {
    if (!giftId) return
    
    const res = await fetch(`${API_BASE_URL}/children/${childId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        wishedFor: {
          disconnect: { id: giftId },
        },
      }),
    })
    if (res.ok) {
      console.log(`✅ Gift ${giftId} removed from child ${childId}`)
      await loadAll()
    } else {
      console.error('Failed to remove gift:', res.status)
    }
  }

  const getGiftIdForChild = (childId: number) => {
    return relations.find((r) => r.A === childId)?.B
  }

  const contextValue: ApiContextType = {
    children: childrenList,
    gifts,
    relations,
    createGift,
    deleteGift,
    assignGiftToChild,
    removeGiftFromChild,
    getGiftIdForChild,
  }

  return React.createElement(ApiContext.Provider, { value: contextValue }, children)
}