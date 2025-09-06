import { useState, useEffect } from "react";
import { Signal } from "lucide-react";
import { motion } from "framer-motion";

const SECTIONS = [
  { id: "A", top: "22%" },
  { id: "B", top: "46%" },
  { id: "C", top: "70%" },
];

const INITIAL_TRAINS = [
  { id: "T001", section: "A", position: 10, status: "clear" },
  { id: "T002", section: "B", position: 50, status: "caution" },
  { id: "T003", section: "C", position: 30, status: "stop" },
  { id: "T004", section: "B", position: 70, status: "clear" }, // Example extra train as per reference image
];

export default function TrainMap() {
  const [trains, setTrains] = useState(INITIAL_TRAINS);

  useEffect(() => {
    const interval = setInterval(() => {
      setTrains((prev) =>
        prev.map((train) => {
          if (train.status === "stop") return train;
          let newPos = train.position + (Math.random() * 10 - 3);
          if (newPos > 100) newPos = 0;
          if (newPos < 0) newPos = 0;
          return { ...train, position: newPos };
        })
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-effect rounded-2xl shadow-lg bg-gradient-to-br from-[#02041a] to-[#011729] relative overflow-hidden">
      <div className="p-4 border-b border-gray-700/80">
        <h2 className="text-lg font-bold text-white">
          <span className="pr-2"><Signal className="inline w-5 h-5 text-cyan-500" /></span>
          Real-Time Train Positions
        </h2>
      </div>
      <div className="relative h-80 overflow-hidden">
        {/* Track lines */}
        {SECTIONS.map((section) => (
          <div
            key={section.id}
            className="train-track-glow absolute left-28 right-8 h-2"
            style={{ top: section.top }}
          />
        ))}

        {/* Section Labels aligned LEFT of each track */}
        <div className="absolute top-7 left-3 flex flex-col gap-[36px]">
          {SECTIONS.map((s) => (
            <div key={s.id} className="bg-background/70 px-3 py-1 rounded font-mono font-bold text-cyan-400 text-base shadow border border-cyan-400/30 tracking-wider">
              Section {s.id}
            </div>
          ))}
        </div>

        {/* Train Markers ON the tracks */}
        {trains.map((train) => {
          const section = SECTIONS.find((s) => s.id === train.section);
          return (
            <motion.div
              key={train.id}
              initial={false}
              animate={{
                left: `calc(27% + ${train.position * 0.7}%)`,
                top: section.top,
              }}
              transition={{ type: "spring", stiffness: 70, damping: 12 }}
              className="absolute pointer-events-none"
              style={{ transform: "translate(-50%, -50%)" }}
            >
              <div
                className={`train-marker ${
                  train.status === "clear"
                    ? "bg-cyan-400 shadow-cyan-500/70"
                    : train.status === "caution"
                    ? "bg-yellow-400 shadow-yellow-500/70"
                    : "bg-red-500 shadow-red-500/70"
                } w-7 h-7 rounded-full flex items-center justify-center shadow-lg ring-4 ring-inset
                ${
                  train.status === "clear"
                    ? "ring-cyan-400/20 animate-glow"
                    : train.status === "caution"
                    ? "ring-yellow-400/30 animate-glow-caution"
                    : "ring-red-500/30 animate-glow-stop"
                }`}
              ></div>
              <div
                className={`text-xs mt-1 font-mono text-white bg-[#171a35]/80 px-3 py-1 rounded border font-bold tracking-wide ${
                  train.status === "clear"
                    ? "border-cyan-400/50"
                    : train.status === "caution"
                    ? "border-yellow-400/50"
                    : "border-red-500/50"
                }`}
              >
                {train.id}
              </div>
            </motion.div>
          );
        })}

        {/* LEGEND, styled modern */}
        <div className="absolute bottom-4 right-4 flex gap-4 bg-[#181d3a]/95 p-3 rounded-lg border border-cyan-200/10">
          <Legend color="text-cyan-400" label="Clear" />
          <Legend color="text-yellow-400" label="Caution" />
          <Legend color="text-red-500" label="Stop" />
        </div>
      </div>
    </div>
  );
}

// Legend unchanged except color highlight
function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-1 text-xs">
      <Signal className={`h-4 w-4 ${color}`} />
      <span className="text-cyan-100 font-semibold">{label}</span>
    </div>
  );
}
