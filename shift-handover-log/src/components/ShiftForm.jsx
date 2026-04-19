import { useState, useContext } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { HandoverContext } from "../context/HandoverContext";

export default function ShiftForm() {
  const { addHandover } = useContext(HandoverContext);
  const [date, setDate] = useState(new Date());
  const [shiftType, setShiftType] = useState("Day");
  const [outgoing, setOutgoing] = useState("");
  const [incoming, setIncoming] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addHandover({
      id: Date.now(),
      date,
      shiftType,
      outgoing,
      incoming,
    });
    alert("Handover submitted!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Shift Handover Form</h2>
      <DatePicker selected={date} onChange={(d) => setDate(d)} />
      <select value={shiftType} onChange={(e) => setShiftType(e.target.value)}>
        <option>Day</option>
        <option>Night</option>
        <option>Weekend</option>
      </select>
      <input placeholder="Outgoing Supervisor" value={outgoing} onChange={(e) => setOutgoing(e.target.value)} />
      <input placeholder="Incoming Supervisor" value={incoming} onChange={(e) => setIncoming(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  );
}
