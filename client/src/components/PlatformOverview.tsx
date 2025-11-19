import { Card, CardContent } from "@/components/ui/card";
import { Factory, ClipboardCheck, Wrench, TrendingUp } from "lucide-react";

const departments = [
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Monitor machine health, sensor data, output rates, and minimize downtime with real-time production analytics.",
    color: "text-chart-1",
  },
  {
    icon: ClipboardCheck,
    title: "Testing & Quality",
    description: "Track defect rates, pass-fail percentages, and QC trends to ensure consistent product quality.",
    color: "text-chart-2",
  },
  {
    icon: Wrench,
    title: "Field Service",
    description: "Analyze service logs, identify recurring issues, and visualize failure patterns across regions.",
    color: "text-chart-3",
  },
  {
    icon: TrendingUp,
    title: "Sales Analytics",
    description: "Gain insights into regional sales performance, customer feedback, and emerging market trends.",
    color: "text-chart-4",
  },
];

export default function PlatformOverview() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-platform">
            Unified Data Intelligence
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-platform-description">
            Our platform seamlessly integrates data from all departments, providing a single source of truth for your entire organization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, index) => {
            const Icon = dept.icon;
            return (
              <Card
                key={dept.title}
                className="hover-elevate transition-all duration-300 border-card-border"
                data-testid={`card-department-${index}`}
              >
                <CardContent className="p-6">
                  <div className={`inline-flex p-3 rounded-lg bg-muted mb-4 ${dept.color}`}>
                    <Icon className="h-8 w-8" data-testid={`icon-${dept.title.toLowerCase().replace(/\s+/g, "-")}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-title-${index}`}>
                    {dept.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-description-${index}`}>
                    {dept.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
