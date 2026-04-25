import { useEffect, useState } from "react";
import { getBalances } from "../../api/timeoff.api";
import styles from "./style.module.scss";

type Balance = {
  employeeId: number;
  locationId: number;
  balance: number;
};

export default function Balances() {
  const [balances, setBalances] = useState<Balance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBalances() {
      try {
        const data: Balance[] = await getBalances();
        setBalances(data);
      } catch (error) {
        console.error("Failed to load balances", error);
      } finally {
        setLoading(false);
      }
    }

    loadBalances();
  }, []);

  if (loading) {
    return <div className="container">Loading balances...</div>;
  }

  return (
    <div className="container">
      <div className={styles.wrapper}>
        <h2>Employee Leave Balances</h2>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Location</th>
              <th>Remaining Days</th>
            </tr>
          </thead>

          <tbody>
            {balances.map((b, index) => (
              <tr key={index}>
                <td>{b.employeeId}</td>
                <td>{b.locationId}</td>
                <td>{b.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
