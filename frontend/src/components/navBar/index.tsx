import { Link } from "react-router-dom";
import styles from "./style.module.scss";

export default function Navbar() {
  return (
    <div className={styles.navbar}>
      <Link to="/">Dashboard</Link>
      <Link to="/balances">Balances</Link>
      <Link to="/sync">Sync</Link>
      <Link to="/timeoff">Request TimeOff</Link>
      <Link to="/manager">Manager Requests</Link>
    </div>
  );
}
