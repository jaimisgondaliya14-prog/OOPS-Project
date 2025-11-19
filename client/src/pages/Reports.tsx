import Navigation from "@/components/Navigation";
import ReportsSection from "@/components/ReportsSection";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, FileText } from "lucide-react";

export default function Reports() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-reports-page">
            Reports & Analytics
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-reports-intro">
            Comprehensive reports and KPIs for all departments with export capabilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Card className="border-card-border" data-testid="card-kpi-category-0">
            <CardContent className="p-6 text-center">
              <div className="inline-flex p-4 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-mono text-foreground mb-2" data-testid="text-kpi-value-0">
                2,847
              </h3>
              <p className="text-sm text-muted-foreground mb-3">Total Reports Generated</p>
              <Badge variant="default" className="text-xs">This Month</Badge>
            </CardContent>
          </Card>

          <Card className="border-card-border" data-testid="card-kpi-category-1">
            <CardContent className="p-6 text-center">
              <div className="inline-flex p-4 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-mono text-foreground mb-2" data-testid="text-kpi-value-1">
                94.2%
              </h3>
              <p className="text-sm text-muted-foreground mb-3">Average KPI Achievement</p>
              <Badge variant="default" className="text-xs bg-green-500/20 text-green-500 border-green-500/30">
                Above Target
              </Badge>
            </CardContent>
          </Card>

          <Card className="border-card-border" data-testid="card-kpi-category-2">
            <CardContent className="p-6 text-center">
              <div className="inline-flex p-4 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-mono text-foreground mb-2" data-testid="text-kpi-value-2">
                48
              </h3>
              <p className="text-sm text-muted-foreground mb-3">Active Dashboard Views</p>
              <Badge variant="default" className="text-xs">Live</Badge>
            </CardContent>
          </Card>
        </div>

        <ReportsSection />

        <div className="mt-16 bg-muted/30 rounded-lg p-8 border border-card-border">
          <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="heading-report-types">
            Report Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Daily Operations",
              "Weekly Summary",
              "Monthly Analytics",
              "Quarterly Review",
              "Compliance Audit",
              "Performance Metrics",
              "Cost Analysis",
              "Quality Reports",
            ].map((category, index) => (
              <div
                key={category}
                className="bg-card border border-card-border rounded-md p-4 hover-elevate transition-all cursor-pointer"
                data-testid={`category-${index}`}
                onClick={() => console.log(`View ${category}`)}
              >
                <span className="text-sm font-medium text-foreground">{category}</span>
                <div className="mt-2 text-xs text-muted-foreground">
                  {Math.floor(Math.random() * 50) + 10} reports
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
