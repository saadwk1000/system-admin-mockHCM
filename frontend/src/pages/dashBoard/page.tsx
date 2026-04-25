import styles from "./style.module.scss";

export default function Dashboard() {
  return (
    <div className="container">
      <div className={styles.dashboard}>
        <h1>HR Leave Management</h1>

        <div className={styles.cards}>
          <div className={styles.card}>
            <h3>Total Employees</h3>
            <p>120</p>
          </div>

          <div className={styles.card}>
            <h3>Pending Requests</h3>
            <p>5</p>
          </div>

          <div className={styles.card}>
            <h3>Approved Leaves</h3>
            <p>48</p>
          </div>
        </div>
      </div>
    </div>
  );
}
