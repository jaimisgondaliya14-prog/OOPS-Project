import { Card, CardContent } from "@/components/ui/card";
import { Database, Download, Cog, HardDrive, BarChart3, Monitor, Users, ArrowRight } from "lucide-react";

const pipelineStages = [
  {
    icon: Database,
    title: "Data Sources",
    description: "Manufacturing, Testing, Field, Sales",
  },
  {
    icon: Download,
    title: "Ingestion",
    description: "Real-time data collection",
  },
  {
    icon: Cog,
    title: "ETL Process",
    description: "Transform & validate",
  },
  {
    icon: HardDrive,
    title: "Storage",
    description: "Centralized data warehouse",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Process & analyze",
  },
  {
    icon: Monitor,
    title: "Visualization",
    description: "Interactive dashboards",
  },
  {
    icon: Users,
    title: "End Users",
    description: "Actionable insights",
  },
];

export default function DataPipelineFlow() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-pipeline">
            Data Pipeline Architecture
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-pipeline-description">
            From raw data to actionable insights - visualize how information flows through our platform
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
            {pipelineStages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <div key={stage.title} className="relative" data-testid={`pipeline-stage-${index}`}>
                  <Card className="h-full border-card-border hover-elevate transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex p-3 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                        <Icon className="h-6 w-6 text-primary" data-testid={`icon-stage-${index}`} />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2 text-sm" data-testid={`text-stage-title-${index}`}>
                        {stage.title}
                      </h3>
                      <p className="text-xs text-muted-foreground" data-testid={`text-stage-description-${index}`}>
                        {stage.description}
                      </p>
                    </CardContent>
                  </Card>
                  
                  {index < pipelineStages.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                      <ArrowRight className="h-4 w-4 text-primary animate-pulse" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
