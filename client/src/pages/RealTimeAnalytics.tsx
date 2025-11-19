import Navigation from "@/components/Navigation";
import DashboardWidget from "@/components/DashboardWidget";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Activity, Cpu, Database, Wifi } from "lucide-react";
import { useState, useEffect } from "react";

//todo: remove mock functionality
function generateLiveData() {
  return Array.from({ length: 20 }, (_, i) => ({
    time: `${i}s`,
    value: Math.floor(Math.random() * 40) + 60,
    packets: Math.floor(Math.random() * 500) + 1000,
  }));
}

export default function RealTimeAnalytics() {
  const [liveData, setLiveData] = useState(generateLiveData());
  const [isStreaming, setIsStreaming] = useState(true);

  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      setLiveData((prev) => {
        const newData = [...prev.slice(1)];
        newData.push({
          time: `${Date.now() % 100}s`,
          value: Math.floor(Math.random() * 40) + 60,
          packets: Math.floor(Math.random() * 500) + 1000,
        });
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="heading-analytics">
                Real-time Analytics
              </h1>
              <p className="text-muted-foreground" data-testid="text-analytics-description">
                Live streaming data from IoT sensors and manufacturing equipment
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-card border border-card-border rounded-lg px-4 py-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" data-testid="indicator-live" />
                <span className="text-sm font-medium text-foreground">Live Streaming</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-metric-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Data Points/sec</span>
              <Activity className="h-4 w-4 text-chart-1" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-data-points">1,247</span>
              <Badge variant="default" className="text-xs">
                <Wifi className="h-3 w-3 mr-1" />
                Live
              </Badge>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-metric-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Active Sensors</span>
              <Cpu className="h-4 w-4 text-chart-2" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-sensors">342</span>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-metric-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Latency</span>
              <Database className="h-4 w-4 text-chart-3" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-latency">12ms</span>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-metric-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Data Processed</span>
              <Activity className="h-4 w-4 text-chart-4" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-processed">24.8GB</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <DashboardWidget
            title="Live Sensor Data Stream"
            onRefresh={() => {
              setLiveData(generateLiveData());
              console.log("Refresh live data");
            }}
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={liveData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </DashboardWidget>

          <DashboardWidget
            title="Network Packets"
            onRefresh={() => {
              setLiveData(generateLiveData());
              console.log("Refresh network data");
            }}
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={liveData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="packets"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </DashboardWidget>
        </div>

        <div className="bg-muted/30 rounded-lg p-8 border border-card-border">
          <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="heading-iot-devices">
            Connected IoT Devices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["Temperature Sensors", "Pressure Monitors", "Vibration Detectors", "Flow Meters", "Motion Sensors", "Power Analyzers"].map((device, index) => (
              <div key={device} className="bg-card border border-card-border rounded-md p-4" data-testid={`device-${index}`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{device}</span>
                  <Badge variant="default" className="text-xs bg-green-500/20 text-green-500 border-green-500/30">
                    Online
                  </Badge>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-muted-foreground">{Math.floor(Math.random() * 50) + 20} active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
