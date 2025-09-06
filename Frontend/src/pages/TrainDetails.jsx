import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { BarChart3, Gauge, Users, Navigation } from "lucide-react";

// Utility: set badge variant based on status
function getStatusBadgeVariant(status) {
  if (status === "clear") return "success";
  if (status === "caution") return "warning";
  return "destructive";
}

const INITIAL_TRAINS = [
  { id: "T001", name: "Express 1", section: "A", speed: 72, passengers: 120, status: "clear", position: "14%", eta: "14:35" },
  { id: "T002", name: "Metro 5", section: "B", speed: 48, passengers: 220, status: "caution", position: "55%", eta: "14:50" },
  { id: "T003", name: "Sprinter", section: "C", speed: 0, passengers: 60, status: "stop", position: "32%", eta: "—" },
  { id: "T004", name: "Regional 2", section: "B", speed: 65, passengers: 180, status: "clear", position: "72%", eta: "14:42" },
];

export default function TrainDetails() {
  const [trains, setTrains] = useState(INITIAL_TRAINS);

  // Simulate live speed/status updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTrains((prev) =>
        prev.map((train) => {
          let newSpeed = Math.max(0, train.speed + (Math.random() * 10 - 5));
          let status =
            newSpeed === 0 ? "stop" : newSpeed < 50 ? "caution" : "clear";
          return { ...train, speed: Math.round(newSpeed), status };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardTitle className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          Train Details
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        {trains.slice(0, 3).map((train) => (
          <div
            key={train.id}
            className="control-panel p-4 border border-border rounded-xl space-y-3 hover:shadow-md transition-all bg-background/70"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-foreground">{train.name}</span>
              <Badge variant={getStatusBadgeVariant(train.status)}>
                {train.status.charAt(0).toUpperCase() + train.status.slice(1)}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Gauge className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">Speed:</span>
                <span className="font-mono text-foreground">{train.speed} km/h</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">Passengers:</span>
                <span className="font-mono text-foreground">{train.passengers}</span>
              </div>
            </div>
            <div className="text-sm flex items-center gap-2">
              <Navigation className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">Position:</span>
              <span className="font-mono text-foreground">{train.position}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

// Note: The fourth train is intentionally omitted for brevity
// You can add pagination or a "View All" button as needed