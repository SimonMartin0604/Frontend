import { useContext } from "react";
import { SantaContext } from "../context/mikulasContext";
import { Gift } from "./Gift";
import { CreateGift } from "./CreateGift";

export function GiftList() {
  const { giftData, deleteGift } = useContext(SantaContext);

  return (
    <div className="container py-5">
      <CreateGift />
      <div className="row g-4">
        {giftData.map((gift) => (
          <div key={gift.id} className="col-sm-6 col-md-4 col-lg-3">
            <Gift gift={gift} onDelete={deleteGift} />
          </div>
        ))}
      </div>
    </div>
  );
}