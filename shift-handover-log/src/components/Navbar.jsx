import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Dashboard</Link> | 
      <Link to="/form">New Handover</Link> | 
      <Link to="/history">History</Link> | 
      <Link to="/timeline">Timeline</Link> | 
      <Link to="/print">Print</Link>
    </nav>
  );
}
