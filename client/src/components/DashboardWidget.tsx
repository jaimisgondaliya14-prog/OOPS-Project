import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Maximize2, Settings } from "lucide-react";
import { ReactNode } from "react";

interface DashboardWidgetProps {
  title: string;
  children: ReactNode;
  onRefresh?: () => void;
  onExpand?: () => void;
  onSettings?: () => void;
  className?: string;
}

export default function DashboardWidget({
  title,
  children,
  onRefresh,
  onExpand,
  onSettings,
  className = "",
}: DashboardWidgetProps) {
  return (
    <Card className={`border-card-border ${className}`} data-testid="card-widget">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold" data-testid="text-widget-title">
          {title}
        </CardTitle>
        <div className="flex items-center gap-1">
          {onRefresh && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                console.log(`${title} refresh triggered`);
                onRefresh();
              }}
              data-testid="button-refresh"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          )}
          {onExpand && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                console.log(`${title} expand triggered`);
                onExpand();
              }}
              data-testid="button-expand"
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          )}
          {onSettings && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                console.log(`${title} settings triggered`);
                onSettings();
              }}
              data-testid="button-settings"
            >
              <Settings className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent data-testid="content-widget">{children}</CardContent>
    </Card>
  );
}
