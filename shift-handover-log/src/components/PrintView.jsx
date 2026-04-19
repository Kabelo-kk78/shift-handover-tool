import { useContext } from "react";
import { HandoverContext } from "../context/HandoverContext";

export default function PrintView() {
  const { handovers } = useContext(HandoverContext);

  const handlePrint = () => window.print();

  return (
    <div>
      <h2>Printable Report</h2>
      {handovers.map(h => (
        <div key={h.id} className="print-card">
          <h3>{h.date.toLocaleDateString()} - {h.shiftType}</h3>
          <p>Outgoing: {h.outgoing} | Incoming: {h.incoming}</p>
          <p>Ore: {h.production.ore} tons | Waste: {h.production.waste} tons</p>
          <p>Notes: {h.critical.notes || "None"}</p>
          <p>Incident: {h.incident.hasIncident ? h.incident.description : "None"}</p>
        </div>
      ))}
    </div>
  );
}
