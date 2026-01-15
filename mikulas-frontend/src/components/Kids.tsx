import { useContext } from "react";
import { ChildCard } from "./Kid";
import { SantaContext } from "../context/mikulasContext";

export function ChildList() {
  const { childData } = useContext(SantaContext);

  return (
    <div className="container py-5">
      <div className="row g-4">
        {childData.map((child) => (
          <div key={child.id} className="col-sm-6 col-md-4 col-lg-3">
            <ChildCard kid={child} />
          </div>
        ))}
      </div>
    </div>
  );
}