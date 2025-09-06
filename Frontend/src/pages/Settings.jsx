import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [refreshRate, setRefreshRate] = useState(5);
  const [alertsEnabled, setAlertsEnabled] = useState(true);

  return (
    <div className="glass-effect rounded-2xl p-6 shadow-lg space-y-6">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      {/* Dark Mode Toggle */}
      <div className="flex items-center justify-between">
        <span className="font-medium">Dark Mode</span>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`relative w-12 h-6 rounded-full transition ${
            darkMode ? "bg-green-500" : "bg-gray-600"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transform transition ${
              darkMode ? "translate-x-6" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Refresh Interval Slider */}
      <div>
        <label className="font-medium block mb-2">
          Data Refresh Interval: <span className="text-sidebar-primary">{refreshRate}s</span>
        </label>
        <input
          type="range"
          min="1"
          max="10"
          value={refreshRate}
          onChange={(e) => setRefreshRate(Number(e.target.value))}
          className="w-full accent-sidebar-primary"
        />
      </div>

      {/* Alerts Toggle */}
      <div className="flex items-center justify-between">
        <span className="font-medium">Critical Alerts</span>
        <button
          onClick={() => setAlertsEnabled(!alertsEnabled)}
          className={`relative w-12 h-6 rounded-full transition ${
            alertsEnabled ? "bg-green-500" : "bg-gray-600"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transform transition ${
              alertsEnabled ? "translate-x-6" : ""
            }`}
          ></span>
        </button>
      </div>
    </div>
  );
}
