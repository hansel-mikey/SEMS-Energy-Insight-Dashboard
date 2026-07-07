import EnergyDashboardFullWidth from "./components/EnergyDashboardFullWidth";
import MachineWiseStatusDashboard from "./components/MachineWiseStatusDashboard";
import { TimeProvider } from "./components/TimeContext";

export default function App() {
  return (
    <TimeProvider>
      <div className="min-h-screen bg-[#f5f5f5] w-full overflow-x-hidden">
        <EnergyDashboardFullWidth />
        <MachineWiseStatusDashboard />
      </div>
    </TimeProvider>
  );
}