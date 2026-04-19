import { useContext } from "react";
import { HandoverContext } from "../context/HandoverContext";

export default function Dashboard() {
  const { handovers } = useContext(HandoverContext);
  const last = handovers[handovers.length - 1];

  return (
    <div>
      <h2>Dashboard</h2>
      {last ? (
        <>
          <h3>Last Handover Summary</h3>
          <p>{last.date.toLocaleDateString()} - {last.shiftType}</p>
          <h3>Equipment Snapshot</h3>
          <ul>
            {Object.entries(last.equipment).map(([k,v]) => <li key={k}>{k}: {v}</li>)}
          </ul>
          <h3>Open Issues</h3>
          <p>{last.incident.hasIncident ? last.incident.description : "None"}</p>
          <h3>Days without LTI</h3>
          <p>{last.incident.type === "LTI" ? 0 : "Counting..."}</p>
          <h3>Pending Maintenance</h3>
          <p>{last.critical.maintenance || "None"}</p>
        </>
      ) : <p>No handovers yet.</p>}
    </div>
  );
}
