import { useState, useEffect } from "react";
import KPIWidget from "../components/KPIWidget";
import TrainMap from "../components/TrainMap";

export default function Dashboard() {
  // ✅ KPI state
  const [kpis, setKpis] = useState({
    activeTrains: 5,
    onSchedule: 3,
    efficiency: 60,
    delay: 7.2,
    issues: 1,
  });

  // ✅ Dummy alerts data
  const [alerts, setAlerts] = useState([
    { id: 1, text: "Train T003 stopped due to signal failure in Section C-2", time: "14:32" },
    { id: 2, text: "Track maintenance scheduled for Section B-3 at 16:00", time: "14:28" },
    { id: 3, text: "Weather advisory: Light rain expected in 2 hours", time: "14:15" },
  ]);

  // ✅ Simulate efficiency fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setKpis((prev) => ({
        ...prev,
        efficiency: Math.max(40, Math.min(95, prev.efficiency + (Math.random() * 10 - 5))),
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* === LEFT SIDE: KPI + Train Map === */}
      <div className="lg:col-span-2 space-y-6">
        {/* KPI Widgets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <KPIWidget title="Active Trains" value={kpis.activeTrains} subtitle={`${kpis.onSchedule} on schedule`} color="blue" />
          <KPIWidget title="Throughput Efficiency" value={`${kpis.efficiency.toFixed(0)}%`} subtitle="Target: 95%" color="cyan" />
          <KPIWidget title="Average Delay" value={`${kpis.delay}m`} subtitle="1 train delayed" color="yellow" />
          <KPIWidget title="Critical Issues" value={kpis.issues} subtitle="Require immediate attention" color="red" />
        </div>

        {/* Real-Time Train Map */}
        <TrainMap />
      </div>

      {/* === RIGHT SIDE: Alerts Panel === */}
      <div className="space-y-4">
        <div className="glass-effect rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold flex items-center space-x-2">
              <span className="text-red-400">⚠</span>
              <span>Active Alerts</span>
            </h2>
            <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">
              {alerts.length}
            </span>
          </div>

          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-red-900/40 border border-red-500/50 rounded-lg p-3 hover:bg-red-900/60 transition"
              >
                <p className="text-sm">{alert.text}</p>
                <span className="text-xs text-gray-400 block mt-1">{alert.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
