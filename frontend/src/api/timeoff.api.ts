import { api } from "./client";

export const getBalances = async () => {
  const res = await api.get("/balances");
  return res.data;
};

export const syncBalances = async () => {
  const res = await api.post("/sync/balances");
  return res.data;
};

export const requestTimeOff = async (data: {
  employeeId: number;
  locationId: number;
  days: number;
}) => {
  const payload = {
    ...data,
    requestId: crypto.randomUUID(),
  };

  const res = await api.post("/timeoff/request", payload);

  return res.data;
};
