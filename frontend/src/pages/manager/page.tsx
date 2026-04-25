import { useEffect, useState } from "react";
import { api } from "../../api/client";

type TimeOffRequest = {
  id: string;
  employeeId: number;
  locationId: number;
  days: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
};

export default function ManagerRequests() {
  const [requests, setRequests] = useState<TimeOffRequest[]>([]);
  const [loading, setLoading] = useState(false);

  // ✅ PURE FETCH FUNCTION (NOT useCallback)
  const fetchRequests = async () => {
    try {
      const res = await api.get("/timeoff/manager/requests");
      setRequests(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  console.log(fetchRequests);

  // ✅ SAFE EFFECT (runs ONCE ONLY)
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      const res = await api.get("/timeoff/manager/requests");

      if (mounted) {
        setRequests(res.data);
        setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const approve = async (id: string) => {
    try {
      await api.post("/timeoff/manager/approve", {
        requestId: id,
      });

      // refresh AFTER action (safe)
      const res = await api.get("/timeoff/manager/requests");
      setRequests(res.data);
    } catch (err) {
      console.error("Approve failed:", err);
    }
  };

  const reject = async (id: string) => {
    try {
      await api.post("/timeoff/manager/reject", {
        requestId: id,
      });

      const res = await api.get("/timeoff/manager/requests");
      setRequests(res.data);
    } catch (err) {
      console.error("Reject failed:", err);
    }
  };

  return (
    <div>
      <h2>Manager Requests</h2>

      {loading && <p>Loading...</p>}

      {!loading && requests.length === 0 && <p>No pending requests</p>}

      {requests.map((r) => (
        <div key={r.id}>
          <p>
            Employee {r.employeeId} — {r.days} days — {r.status}
          </p>

          <button onClick={() => approve(r.id)}>Approve</button>
          <button onClick={() => reject(r.id)}>Reject</button>
        </div>
      ))}
    </div>
  );
}
