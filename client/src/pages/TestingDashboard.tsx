import Navigation from "@/components/Navigation";
import DashboardWidget from "@/components/DashboardWidget";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from "recharts";
import { CheckCircle2, XCircle, AlertCircle, TrendingDown } from "lucide-react";

//todo: remove mock functionality
const defectRateData = [
  { week: "Week 1", rate: 2.4, target: 3.0 },
  { week: "Week 2", rate: 2.1, target: 3.0 },
  { week: "Week 3", rate: 1.8, target: 3.0 },
  { week: "Week 4", rate: 2.0, target: 3.0 },
];

const passFailData = [
  { batch: "Batch 1", pass: 95, fail: 5 },
  { batch: "Batch 2", pass: 97, fail: 3 },
  { batch: "Batch 3", pass: 93, fail: 7 },
  { batch: "Batch 4", pass: 96, fail: 4 },
  { batch: "Batch 5", pass: 98, fail: 2 },
];

const qcTrendsData = [
  { day: "Mon", inspected: 520, passed: 502, failed: 18 },
  { day: "Tue", inspected: 485, passed: 475, failed: 10 },
  { day: "Wed", inspected: 510, passed: 495, failed: 15 },
  { day: "Thu", inspected: 495, passed: 483, failed: 12 },
  { day: "Fri", inspected: 530, passed: 518, failed: 12 },
];

export default function TestingDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="heading-dashboard">
            Testing & Quality Dashboard
          </h1>
          <p className="text-muted-foreground" data-testid="text-dashboard-description">
            Quality control metrics and defect analysis
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Pass Rate</span>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-pass-rate">96.2%</span>
              <Badge variant="default" className="text-xs bg-green-500/20 text-green-500 border-green-500/30">
                +2.1%
              </Badge>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Defect Rate</span>
              <XCircle className="h-4 w-4 text-red-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-defect-rate">2.0%</span>
              <div className="flex items-center gap-1 text-green-500">
                <TrendingDown className="h-4 w-4" />
                <span className="text-sm">-0.4%</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Inspected Today</span>
              <AlertCircle className="h-4 w-4 text-chart-1" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-inspected">2,540</span>
              <span className="text-sm text-muted-foreground">units</span>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">QC Compliance</span>
              <CheckCircle2 className="h-4 w-4 text-chart-1" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-compliance">98.5%</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <DashboardWidget
            title="Defect Rate Trends"
            onRefresh={() => console.log("Refresh defect rate")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={defectRateData}>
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
                <Line type="monotone" dataKey="rate" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Defect Rate %" />
                <Line type="monotone" dataKey="target" stroke="hsl(var(--chart-1))" strokeWidth={2} strokeDasharray="5 5" name="Target %" />
              </LineChart>
            </ResponsiveContainer>
          </DashboardWidget>

          <DashboardWidget
            title="Pass/Fail Distribution"
            onRefresh={() => console.log("Refresh pass/fail")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={passFailData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="batch" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Bar dataKey="pass" stackId="a" fill="hsl(var(--chart-1))" name="Pass %" />
                <Bar dataKey="fail" stackId="a" fill="hsl(var(--chart-2))" name="Fail %" />
              </BarChart>
            </ResponsiveContainer>
          </DashboardWidget>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <DashboardWidget
            title="Weekly QC Trends"
            onRefresh={() => console.log("Refresh QC trends")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={qcTrendsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="passed" stackId="1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" name="Passed" />
                <Area type="monotone" dataKey="failed" stackId="1" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" name="Failed" />
              </AreaChart>
            </ResponsiveContainer>
          </DashboardWidget>
        </div>
      </div>
    </div>
  );
}
