import Navigation from "@/components/Navigation";
import DashboardWidget from "@/components/DashboardWidget";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from "recharts";
import { Wrench, Clock, MapPin, AlertTriangle } from "lucide-react";

//todo: remove mock functionality
const serviceLogsData = [
  { month: "Jan", completed: 145, pending: 12 },
  { month: "Feb", completed: 132, pending: 8 },
  { month: "Mar", completed: 158, pending: 15 },
  { month: "Apr", completed: 165, pending: 10 },
  { month: "May", completed: 142, pending: 7 },
];

const issueTypesData = [
  { name: "Electrical", value: 35, color: "hsl(var(--chart-1))" },
  { name: "Mechanical", value: 28, color: "hsl(var(--chart-2))" },
  { name: "Software", value: 22, color: "hsl(var(--chart-3))" },
  { name: "Calibration", value: 15, color: "hsl(var(--chart-4))" },
];

const responseTimeData = [
  { week: "Week 1", avgTime: 4.2 },
  { week: "Week 2", avgTime: 3.8 },
  { week: "Week 3", avgTime: 4.5 },
  { week: "Week 4", avgTime: 3.5 },
];

const regionalData = [
  { region: "North", issues: 42, resolved: 38 },
  { region: "South", issues: 35, resolved: 33 },
  { region: "East", issues: 48, resolved: 45 },
  { region: "West", issues: 38, resolved: 36 },
];

export default function FieldServiceDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="heading-dashboard">
            Field Service Dashboard
          </h1>
          <p className="text-muted-foreground" data-testid="text-dashboard-description">
            Service logs, issue tracking, and regional performance
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Active Tickets</span>
              <Wrench className="h-4 w-4 text-chart-1" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-active-tickets">52</span>
              <Badge variant="default" className="text-xs">Live</Badge>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Avg Response Time</span>
              <Clock className="h-4 w-4 text-chart-2" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-response-time">3.8</span>
              <span className="text-sm text-muted-foreground">hours</span>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Resolved This Month</span>
              <MapPin className="h-4 w-4 text-chart-3" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-resolved">152</span>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Critical Issues</span>
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-critical">7</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <DashboardWidget
            title="Service Log Trends"
            onRefresh={() => console.log("Refresh service logs")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={serviceLogsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Bar dataKey="completed" fill="hsl(var(--chart-1))" name="Completed" />
                <Bar dataKey="pending" fill="hsl(var(--chart-2))" name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </DashboardWidget>

          <DashboardWidget
            title="Recurring Issue Types"
            onRefresh={() => console.log("Refresh issue types")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={issueTypesData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name} (${entry.value})`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {issueTypesData.map((entry, index) => (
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DashboardWidget
            title="Average Response Time"
            onRefresh={() => console.log("Refresh response time")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="avgTime" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Avg Time (hours)" />
              </LineChart>
            </ResponsiveContainer>
          </DashboardWidget>

          <DashboardWidget
            title="Regional Performance"
            onRefresh={() => console.log("Refresh regional data")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={regionalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="region" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Bar dataKey="issues" fill="hsl(var(--chart-1))" name="Total Issues" />
                <Bar dataKey="resolved" fill="hsl(var(--chart-3))" name="Resolved" />
              </BarChart>
            </ResponsiveContainer>
          </DashboardWidget>
        </div>
      </div>
    </div>
  );
}
