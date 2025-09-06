import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import useLiveTrains from "../hooks/useLiveTrains";

export default function Analytics() {
  const { efficiency, activeTrains } = useLiveTrains();
  const [lineData, setLineData] = useState([]);
  const [barData, setBarData] = useState([
    { hour: "00:00", trains: 0 },
    { hour: "06:00", trains: 0 },
    { hour: "12:00", trains: 0 },
    { hour: "18:00", trains: 0 },
  ]);

  // Append efficiency data every update
  useEffect(() => {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setLineData((prev) => [...prev.slice(-9), { time: now, value: efficiency }]);

    // Simulate trains per hour (just update random bar value)
    setBarData((prev) =>
      prev.map((item) => ({
        ...item,
        trains: Math.max(0, item.trains + Math.floor(Math.random() * 3) - 1),
      }))
    );
  }, [efficiency]);

  return (
    <div className="space-y-8">
      {/* Line Chart */}
      <div className="glass-effect rounded-2xl p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-4">Throughput Efficiency Trend</h1>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="time" tick={{ fill: "#aaa", fontSize: 12 }} />
            <YAxis domain={[0, 100]} tick={{ fill: "#aaa", fontSize: 12 }} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#00c2ff"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="glass-effect rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Trains Per Hour</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="hour" tick={{ fill: "#aaa", fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fill: "#aaa", fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="trains" fill="#00c2ff" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
