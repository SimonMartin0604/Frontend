import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { SantaContext } from "../context/mikulasContext";
import type { Child, Gift } from "../types";

export function ChildDetail() {
  const { id } = useParams<{ id: string }>();
  const { childData, giftData, getGiftsOfChild, assignGiftToChild, removeGiftFromChild } = useContext(SantaContext);
  const [child, setChild] = useState<Child | null>(null);
  const [childGifts, setChildGifts] = useState<Gift[]>([]);

  useEffect(() => {
    if (id) {
      const foundChild = childData.find(c => c.id === parseInt(id));
      setChild(foundChild || null);
      getGiftsOfChild(parseInt(id)).then(setChildGifts);
    }
  }, [id, childData, getGiftsOfChild]);

  if (!child) {
    return <div>Loading...</div>;
  }

  const availableGifts = giftData.filter(g => !childGifts.some(cg => cg.id === g.id));

  const handleAssign = async (giftId: number) => {
    await assignGiftToChild(child.id, giftId);
    const updatedGifts = await getGiftsOfChild(child.id);
    setChildGifts(updatedGifts);
  };

  const handleRemove = async (giftId: number) => {
    await removeGiftFromChild(child.id, giftId);
    const updatedGifts = await getGiftsOfChild(child.id);
    setChildGifts(updatedGifts);
  };

  return (
    <div className="container py-5">
      <h1>{child.name} Részletei</h1>
      <p>Lakhely: {child.location}</p>
      <p>Jó volt: {child.wasGood ? 'Igen' : 'Nem'}</p>

      <h2>Ajándékok</h2>
      <ul>
        {childGifts.map(gift => (
          <li key={gift.id}>
            {gift.name} ({gift.material}, {gift.wheight}kg)
            <button onClick={() => handleRemove(gift.id)}>Eltávolítás</button>
          </li>
        ))}
      </ul>

      <h2>Ajándék Hozzárendelése</h2>
      <select onChange={(e) => {
        const giftId = parseInt(e.target.value);
        if (giftId) handleAssign(giftId);
      }}>
        <option value="">Válassz ajándékot</option>
        {availableGifts.map(gift => (
          <option key={gift.id} value={gift.id}>{gift.name}</option>
        ))}
      </select>
    </div>
  );
}