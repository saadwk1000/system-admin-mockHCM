import { syncBalances } from "../../api/timeoff.api";
import styles from "./style.module.scss";

export default function Sync() {
  const sync = async () => {
    const res = await syncBalances();
    alert(res.message || "Sync completed");
  };

  return (
    <div className="container">
      <div className={styles.syncCard}>
        <h2>Sync HCM Data</h2>
        <p>Pull latest balances from the HCM service.</p>

        <button onClick={sync}>Start Sync</button>
      </div>
    </div>
  );
}
