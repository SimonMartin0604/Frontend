import { useContext, useEffect, useState } from "react";
import { SantaContext } from "../context/mikulasContext";
import type { Gift } from "../types";

export function DeleteGiftFromKid() {
  const { childData, getGiftsOfChild, removeGiftFromChild } =
    useContext(SantaContext);

  const [selectedChildId, setSelectedChildId] = useState<number | "">("");
  const [selectedGiftId, setSelectedGiftId] = useState<number | "">("");
  const [childGifts, setChildGifts] = useState<Gift[]>([]);

  useEffect(() => {
    const loadGifts = async () => {
      if (selectedChildId !== "") {
        try {
          const gifts = await getGiftsOfChild(selectedChildId);
          setChildGifts(gifts);
          setSelectedGiftId("");
        } catch (error) {
          console.error(error);
          setChildGifts([]);
        }
      } else {
        setChildGifts([]);
      }
    };
    loadGifts();
  }, [selectedChildId, getGiftsOfChild]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedChildId === "" || selectedGiftId === "") {
      alert("Select a child and a gift!");
      return;
    }

    try {
      await removeGiftFromChild(selectedChildId, selectedGiftId);
      alert("Gift successfully removed");

      const gifts = await getGiftsOfChild(selectedChildId);
      setChildGifts(gifts);
      setSelectedGiftId("");
    } catch (error) {
      console.error(error);
      alert("Error removing gift");
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center">
      <form 
        onSubmit={handleSubmit} 
        className="p-4 shadow-lg rounded-4 bg-light w-100"
        style={{ maxWidth: "400px" }}
      >
        <h3 className="text-center mb-4">Ajándék törlése a gyerektől</h3>

        <div className="mb-3">
          <label className="form-label">Gyerek</label>
          <select
            className="form-select"
            value={selectedChildId}
            onChange={(e) => setSelectedChildId(e.target.value === "" ? "" : Number(e.target.value))}
          >
            <option value="">-- válassz gyereket --</option>
            {childData.map((child) => (
              <option key={child.id} value={child.id}>
                {child.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="form-label">Ajándék</label>
          <select
            className="form-select"
            value={selectedGiftId}
            disabled={childGifts.length === 0}
            onChange={(e) => setSelectedGiftId(e.target.value === "" ? "" : Number(e.target.value))}
          >
            <option value="">-- válassz ajándékot --</option>
            {childGifts.map((gift) => (
              <option key={gift.id} value={gift.id}>
                {gift.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-danger w-100"
          disabled={!selectedChildId || !selectedGiftId}
        >
          Remove
        </button>
      </form>
    </div>
  );
}