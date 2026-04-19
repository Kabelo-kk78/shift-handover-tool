import { useContext } from "react";
import { HandoverContext } from "../context/HandoverContext";

export default function HistoryView() {
  const { handovers, deleteHandover } = useContext(HandoverContext);

  return (
    <div>
      <h2>Handover History</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th><th>Shift</th><th>Outgoing</th><th>Incoming</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {handovers.map(h => (
            <tr key={h.id}>
              <td>{h.date.toLocaleDateString()}</td>
              <td>{h.shiftType}</td>
              <td>{h.outgoing}</td>
              <td>{h.incoming}</td>
              <td>
                <button onClick={() => alert(JSON.stringify(h,null,2))}>View</button>
                <button onClick={() => deleteHandover(h.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
