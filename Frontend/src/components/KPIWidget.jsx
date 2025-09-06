export default function KPIWidget({ title, value, subtitle, color }) {
  // Map colors to Tailwind utility classes
  const colorMap = {
    blue: "text-blue-400",
    cyan: "text-cyan-400",
    yellow: "text-yellow-400",
    red: "text-red-400",
  };

  return (
    <div className="glass-effect rounded-2xl p-4 shadow-lg flex flex-col justify-between">
      {/* Title */}
      <h3 className="text-sm font-medium text-gray-300">{title}</h3>

      {/* Main Value */}
      <div className={`text-3xl font-bold ${colorMap[color]}`}>{value}</div>

      {/* Subtitle */}
      <span className="text-xs text-gray-400">{subtitle}</span>
    </div>
  );
}
