import { Link } from "react-router-dom";

interface ChildProps {
  kid: {
    id: number;
    name: string;
    location: string;
    wasGood: boolean;
  };
}

export function ChildCard({ kid }: ChildProps) {
  return (
    <div className="card shadow-sm rounded-4 h-100">
      <div className="card-body d-flex flex-column justify-content-between">
        <h5 className="card-title">{kid.name}</h5>
        <p className="card-text mb-3">
          Lakhely: {kid.location} <br />
          Jó volt: {kid.wasGood ? 'Igen' : 'Nem'}
        </p>
        {/* Add link to detail */}
        <Link to={`/children/${kid.id}`} className="btn btn-primary w-100 btn-sm">
          Részletek megtekintése
        </Link>
      </div>
    </div>
  );
}