import Navigation from "@/components/Navigation";
import DataPipelineFlow from "@/components/DataPipelineFlow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, Zap, CheckCircle2 } from "lucide-react";

export default function DataPipeline() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-pipeline-page">
            Data Pipeline Architecture
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-pipeline-intro">
            Comprehensive view of how data flows through our platform from collection to visualization
          </p>
        </div>

        <DataPipelineFlow />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-card-border" data-testid="card-feature-0">
            <CardHeader>
              <div className="inline-flex p-3 rounded-lg bg-primary/10 border border-primary/20 mb-4 w-fit">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <CardTitle data-testid="text-feature-title-0">Real-time Ingestion</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground" data-testid="text-feature-description-0">
                Continuous data collection from IoT sensors, manufacturing equipment, testing stations, and field devices with millisecond latency.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <Badge variant="default" className="text-xs">
                  <Zap className="h-3 w-3 mr-1" />
                  Live
                </Badge>
                <span className="text-xs text-muted-foreground">99.9% uptime</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border" data-testid="card-feature-1">
            <CardHeader>
              <div className="inline-flex p-3 rounded-lg bg-primary/10 border border-primary/20 mb-4 w-fit">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <CardTitle data-testid="text-feature-title-1">Data Validation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground" data-testid="text-feature-description-1">
                Automated quality checks, schema validation, and error handling ensure data integrity across all sources before processing.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <Badge variant="default" className="text-xs bg-green-500/20 text-green-500 border-green-500/30">
                  Validated
                </Badge>
                <span className="text-xs text-muted-foreground">100% coverage</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border" data-testid="card-feature-2">
            <CardHeader>
              <div className="inline-flex p-3 rounded-lg bg-primary/10 border border-primary/20 mb-4 w-fit">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <CardTitle data-testid="text-feature-title-2">High Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground" data-testid="text-feature-description-2">
                Distributed processing architecture handles millions of data points per second with automatic scaling and load balancing.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <Badge variant="default" className="text-xs">
                  Scalable
                </Badge>
                <span className="text-xs text-muted-foreground">Auto-scaling enabled</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 bg-muted/30 rounded-lg p-8 border border-card-border">
          <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="heading-tech-stack">
            Technology Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Apache Kafka", "PostgreSQL", "Redis Cache", "Elasticsearch", "Apache Spark", "TimescaleDB", "GraphQL API", "WebSocket"].map((tech, index) => (
              <div key={tech} className="bg-card border border-card-border rounded-md p-4 text-center" data-testid={`tech-${index}`}>
                <span className="text-sm font-medium text-foreground">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
