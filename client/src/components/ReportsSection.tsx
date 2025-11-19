import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, TrendingUp, CheckCircle2 } from "lucide-react";

const reports = [
  {
    title: "Manufacturing Performance Report",
    description: "Comprehensive analysis of production efficiency, machine uptime, and output quality metrics.",
    icon: TrendingUp,
    size: "2.4 MB",
    type: "PDF",
  },
  {
    title: "Quality Compliance Report",
    description: "Detailed QC metrics, defect analysis, and regulatory compliance documentation.",
    icon: CheckCircle2,
    size: "1.8 MB",
    type: "PDF",
  },
  {
    title: "Field Service Analytics",
    description: "Service logs, recurring issue patterns, and regional failure analysis.",
    icon: FileText,
    size: "3.1 MB",
    type: "PDF",
  },
  {
    title: "Sales Performance Dashboard",
    description: "Regional sales trends, customer feedback analysis, and market insights.",
    icon: TrendingUp,
    size: "2.7 MB",
    type: "PDF",
  },
];

export default function ReportsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-reports">
            Sample Reports & Analytics
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-reports-description">
            Access comprehensive reports and KPIs across all departments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((report, index) => {
            const Icon = report.icon;
            return (
              <Card key={report.title} className="border-card-border hover-elevate" data-testid={`card-report-${index}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                        <Icon className="h-5 w-5 text-primary" data-testid={`icon-report-${index}`} />
                      </div>
                      <div>
                        <CardTitle className="text-lg mb-2" data-testid={`text-report-title-${index}`}>
                          {report.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground" data-testid={`text-report-description-${index}`}>
                          {report.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span data-testid={`text-report-type-${index}`}>{report.type}</span>
                      <span data-testid={`text-report-size-${index}`}>{report.size}</span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => console.log(`Download ${report.title}`)}
                      data-testid={`button-download-${index}`}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
