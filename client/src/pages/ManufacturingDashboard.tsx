import Navigation from "@/components/Navigation";
import DashboardWidget from "@/components/DashboardWidget";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, TrendingDown, Activity, AlertTriangle } from "lucide-react";

//todo: remove mock functionality
const machineHealthData = [
  { time: "00:00", efficiency: 92, temp: 68, vibration: 2.1 },
  { time: "04:00", efficiency: 88, temp: 72, vibration: 2.3 },
  { time: "08:00", efficiency: 95, temp: 70, vibration: 1.9 },
  { time: "12:00", efficiency: 91, temp: 74, vibration: 2.5 },
  { time: "16:00", efficiency: 93, temp: 71, vibration: 2.0 },
  { time: "20:00", efficiency: 89, temp: 69, vibration: 2.2 },
];

const outputData = [
  { shift: "Morning", units: 1250, target: 1200 },
  { shift: "Afternoon", units: 1180, target: 1200 },
  { shift: "Night", units: 1220, target: 1200 },
];

const downtimeData = [
  { name: "Planned Maintenance", value: 15, color: "hsl(var(--chart-1))" },
  { name: "Equipment Failure", value: 8, color: "hsl(var(--chart-2))" },
  { name: "Material Shortage", value: 5, color: "hsl(var(--chart-3))" },
  { name: "Other", value: 3, color: "hsl(var(--chart-4))" },
];

export default function ManufacturingDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="heading-dashboard">
            Manufacturing Dashboard
          </h1>
          <p className="text-muted-foreground" data-testid="text-dashboard-description">
            Real-time production metrics and machine health monitoring
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Overall Efficiency</span>
              <Activity className="h-4 w-4 text-chart-1" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-efficiency">92.5%</span>
              <div className="flex items-center gap-1 text-green-500">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">+3.2%</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Active Machines</span>
              <Badge variant="default" className="text-xs">Live</Badge>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-machines">24/26</span>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Output Rate</span>
              <TrendingUp className="h-4 w-4 text-chart-1" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-output">1,250</span>
              <span className="text-sm text-muted-foreground">units/hr</span>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Downtime Today</span>
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-downtime">31</span>
              <span className="text-sm text-muted-foreground">minutes</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <DashboardWidget
            title="Machine Health & Efficiency"
            onRefresh={() => console.log("Refresh machine health")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={machineHealthData}>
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
                <Legend />
                <Line type="monotone" dataKey="efficiency" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Efficiency %" />
                <Line type="monotone" dataKey="temp" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Temperature °F" />
              </LineChart>
            </ResponsiveContainer>
          </DashboardWidget>

          <DashboardWidget
            title="Output by Shift"
            onRefresh={() => console.log("Refresh output data")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={outputData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="shift" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Bar dataKey="units" fill="hsl(var(--chart-1))" name="Actual Output" />
                <Bar dataKey="target" fill="hsl(var(--chart-2))" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </DashboardWidget>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DashboardWidget
            title="Downtime Analysis"
            onRefresh={() => console.log("Refresh downtime")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={downtimeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {downtimeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </DashboardWidget>

          <DashboardWidget
            title="Sensor Data Trends"
            onRefresh={() => console.log("Refresh sensors")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={machineHealthData}>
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
                <Legend />
                <Line type="monotone" dataKey="vibration" stroke="hsl(var(--chart-3))" strokeWidth={2} name="Vibration (mm/s)" />
              </LineChart>
            </ResponsiveContainer>
          </DashboardWidget>
        </div>
      </div>
    </div>
  );
}
