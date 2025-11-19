import DashboardWidget from "../DashboardWidget";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockData = [
  { time: "00:00", value: 65 },
  { time: "04:00", value: 72 },
  { time: "08:00", value: 85 },
  { time: "12:00", value: 78 },
  { time: "16:00", value: 90 },
  { time: "20:00", value: 82 },
];

export default function DashboardWidgetExample() {
  return (
    <div className="p-8 bg-background">
      <DashboardWidget
        title="Machine Performance"
        onRefresh={() => console.log("Refresh")}
        onExpand={() => console.log("Expand")}
        onSettings={() => console.log("Settings")}
      >
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={mockData}>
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
            <Line type="monotone" dataKey="value" stroke="hsl(var(--chart-1))" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </DashboardWidget>
    </div>
  );
}
