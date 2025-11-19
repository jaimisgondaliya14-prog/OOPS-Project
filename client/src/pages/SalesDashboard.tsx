import Navigation from "@/components/Navigation";
import DashboardWidget from "@/components/DashboardWidget";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { DollarSign, TrendingUp, Users, Star } from "lucide-react";

//todo: remove mock functionality
const salesTrendsData = [
  { month: "Jan", revenue: 245000, target: 220000 },
  { month: "Feb", revenue: 268000, target: 250000 },
  { month: "Mar", revenue: 292000, target: 280000 },
  { month: "Apr", revenue: 315000, target: 300000 },
  { month: "May", revenue: 338000, target: 320000 },
];

const regionalSalesData = [
  { region: "North America", q1: 850000, q2: 920000 },
  { region: "Europe", q1: 720000, q2: 780000 },
  { region: "Asia Pacific", q1: 680000, q2: 750000 },
  { region: "Latin America", q1: 420000, q2: 465000 },
];

const customerSatisfactionData = [
  { week: "Week 1", score: 4.2 },
  { week: "Week 2", score: 4.5 },
  { week: "Week 3", score: 4.3 },
  { week: "Week 4", score: 4.6 },
];

const productPerformanceData = [
  { product: "Product A", sales: 125000 },
  { product: "Product B", sales: 98000 },
  { product: "Product C", sales: 87000 },
  { product: "Product D", sales: 72000 },
  { product: "Product E", sales: 56000 },
];

export default function SalesDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="heading-dashboard">
            Sales Dashboard
          </h1>
          <p className="text-muted-foreground" data-testid="text-dashboard-description">
            Regional analytics, customer insights, and revenue trends
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Revenue</span>
              <DollarSign className="h-4 w-4 text-chart-1" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-revenue">$338K</span>
              <div className="flex items-center gap-1 text-green-500">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">+7.3%</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">New Customers</span>
              <Users className="h-4 w-4 text-chart-2" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-customers">142</span>
              <Badge variant="default" className="text-xs">This Month</Badge>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Avg Deal Size</span>
              <DollarSign className="h-4 w-4 text-chart-3" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-deal-size">$2,380</span>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-lg p-6" data-testid="card-kpi-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Customer Satisfaction</span>
              <Star className="h-4 w-4 text-yellow-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-satisfaction">4.6</span>
              <span className="text-sm text-muted-foreground">/5.0</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <DashboardWidget
            title="Revenue Trends"
            onRefresh={() => console.log("Refresh revenue")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesTrendsData}>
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
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" name="Revenue ($)" />
                <Area type="monotone" dataKey="target" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.3} name="Target ($)" />
              </AreaChart>
            </ResponsiveContainer>
          </DashboardWidget>

          <DashboardWidget
            title="Regional Performance"
            onRefresh={() => console.log("Refresh regional sales")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={regionalSalesData}>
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
                <Bar dataKey="q1" fill="hsl(var(--chart-1))" name="Q1" />
                <Bar dataKey="q2" fill="hsl(var(--chart-2))" name="Q2" />
              </BarChart>
            </ResponsiveContainer>
          </DashboardWidget>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DashboardWidget
            title="Customer Satisfaction Score"
            onRefresh={() => console.log("Refresh satisfaction")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={customerSatisfactionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis domain={[0, 5]} stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="score" stroke="hsl(var(--chart-3))" strokeWidth={2} name="CSAT Score" />
              </LineChart>
            </ResponsiveContainer>
          </DashboardWidget>

          <DashboardWidget
            title="Product Performance"
            onRefresh={() => console.log("Refresh product performance")}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productPerformanceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis dataKey="product" type="category" stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Bar dataKey="sales" fill="hsl(var(--chart-4))" name="Sales ($)" />
              </BarChart>
            </ResponsiveContainer>
          </DashboardWidget>
        </div>
      </div>
    </div>
  );
}
