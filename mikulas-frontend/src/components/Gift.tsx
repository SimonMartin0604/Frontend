import type { GiftProps } from "../types";

export function Gift({ gift, onDelete }: GiftProps) {
  return (
    <div className="card shadow-sm rounded-4 h-100">
      <div className="card-body d-flex flex-column justify-content-between">
        <h5 className="card-title">{gift.name}</h5>
        <p className="card-text mb-3">
          Anyag: {gift.material} <br />
          Súly: {gift.wheight} kg
        </p>
        <button
          className="btn btn-danger w-100 btn-sm"
          onClick={() => onDelete(gift.id)}
        >
          Törlés
        </button>
      </div>
    </div>
  );
}