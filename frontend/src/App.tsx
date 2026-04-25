import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navBar/index";

import Dashboard from "./pages/dashBoard/page";
import Balances from "./pages/balances/page";
import Sync from "./pages/sync/page";
import TimeOff from "./pages/timeOff/page";
import ManagerRequests from "./pages/manager/page";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/balances" element={<Balances />} />
        <Route path="/sync" element={<Sync />} />
        <Route path="/timeoff" element={<TimeOff />} />
        <Route path="/manager" element={<ManagerRequests />} />
      </Routes>
    </>
  );
}
