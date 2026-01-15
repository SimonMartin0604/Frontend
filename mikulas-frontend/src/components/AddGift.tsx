import { useContext, useState } from "react";
import { SantaContext } from "../context/mikulasContext";

export function AddGiftToKid() {
  const { childData, giftData, assignGiftToChild } = useContext(SantaContext);

  const [selectedChildId, setSelectedChildId] = useState<number | "">("");
  const [selectedGiftId, setSelectedGiftId] = useState<number | "">("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedChildId === "" || selectedGiftId === "") {
      alert("Select a child and a gift!");
      return;
    }

    try {
      await assignGiftToChild(selectedChildId, selectedGiftId);
      alert("Gift successfully added!");
      setSelectedChildId("");
      setSelectedGiftId("");
    } catch (error) {
      console.error(error);
      alert("Error adding gift");
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center">
      <form 
        onSubmit={handleSubmit} 
        className="p-4 shadow-sm rounded-4 bg-light w-100"
        style={{ maxWidth: "400px" }}
      >
        <h3 className="text-center mb-4">Ajándék hozzáadása gyerekhez</h3>

        <div className="mb-3">
          <label className="form-label">Gyerek</label>
          <select
            className="form-select"
            value={selectedChildId}
            onChange={(e) => setSelectedChildId(Number(e.target.value))}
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
            onChange={(e) => setSelectedGiftId(Number(e.target.value))}
          >
            <option value="">-- válassz ajándékot --</option>
            {giftData.map((gift) => (
              <option key={gift.id} value={gift.id}>
                {gift.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-success w-100"
          disabled={!selectedChildId || !selectedGiftId}
        >
          Hozzáadás
        </button>
      </form>
    </div>
  );
}