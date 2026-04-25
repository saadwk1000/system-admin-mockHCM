import { useState } from "react";
import { requestTimeOff } from "../../api/timeoff.api";
import styles from "./style.module.scss";

type TimeOffRequest = {
  employeeId: number;
  locationId: number;
  days: number;
};

export default function TimeOff() {
  const [employeeId, setEmployeeId] = useState<number>(0);
  const [locationId, setLocationId] = useState<number>(0);
  const [days, setDays] = useState<number>(0);

  const submitRequest = async () => {
    try {
      const payload: TimeOffRequest = {
        employeeId,
        locationId,
        days,
      };

      const res = await requestTimeOff(payload);

      alert("Leave Approved. Remaining Balance: " + res.remainingBalance);

      window.location.href = "/balances";
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Something went wrong");
      }
    }
  };

  return (
    <div className="container">
      <div className={styles.formCard}>
        <h2>Request Time Off</h2>

        <div className={styles.formGroup}>
          <label>Employee ID</label>
          <input
            type="number"
            value={employeeId}
            onChange={(e) => setEmployeeId(Number(e.target.value))}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Location ID</label>
          <input
            type="number"
            placeholder="0"
            onChange={(e) => setLocationId(Number(e.target.value))}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Days Requested</label>
          <input
            type="number"
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
          />
        </div>

        <button className={styles.submitBtn} onClick={submitRequest}>
          Submit Request
        </button>
      </div>
    </div>
  );
}
