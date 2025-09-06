// 📂 src/hooks/useLiveTrains.js
import { useState, useEffect } from "react";

export default function useLiveTrains() {
  const [data, setData] = useState({
    activeTrains: 5,
    efficiency: 60,
    averageDelay: 7.2,
    criticalIssues: 1,
  });

  useEffect(() => {
    // 🔄 Simulate data updates every 5s
    const interval = setInterval(() => {
      setData({
        activeTrains: Math.floor(Math.random() * 10) + 1,  // 1-10 trains
        efficiency: Math.floor(Math.random() * 40) + 60,   // 60-100%
        averageDelay: (Math.random() * 10).toFixed(1),      // 0-10 min
        criticalIssues: Math.floor(Math.random() * 2),      // 0 or 1
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return data;
}
