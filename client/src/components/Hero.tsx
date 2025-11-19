import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, BarChart3 } from "lucide-react";
import heroImage from "@assets/generated_images/Industrial_data_network_hero_background_14fec1e8.png";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2 mb-8 backdrop-blur-sm">
          <BarChart3 className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary" data-testid="text-badge">
            Enterprise Data Management
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight" data-testid="heading-hero">
          Centralized Industrial
          <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mt-2">
            Data Management Platform
          </span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12" data-testid="text-hero-description">
          Real-time insights from manufacturing, testing, field service, and sales data.
          Unify your operations with advanced analytics and visualization tools.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/manufacturing">
            <Button size="lg" className="min-w-[200px]" data-testid="button-view-dashboards">
              View Dashboards
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/pipeline">
            <Button
              size="lg"
              variant="outline"
              className="min-w-[200px] backdrop-blur-md bg-background/20"
              data-testid="button-explore-pipeline"
            >
              Explore Data Pipeline
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
