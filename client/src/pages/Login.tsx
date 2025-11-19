import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Activity, Lock, User } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", { username, password });
    
    toast({
      title: "Login Successful",
      description: "Welcome to the Data Platform",
    });
    
    setTimeout(() => {
      setLocation("/manufacturing");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <Activity className="h-8 w-8 text-primary" data-testid="icon-logo" />
              <span className="text-2xl font-bold text-foreground">DataPlatform</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="heading-login">
              Admin Login
            </h1>
            <p className="text-muted-foreground" data-testid="text-login-description">
              Access your dashboard and analytics
            </p>
          </div>

          <Card className="border-card-border">
            <CardHeader>
              <CardTitle data-testid="heading-card">Sign In</CardTitle>
              <CardDescription data-testid="text-card-description">
                Enter your credentials to access the platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-foreground mb-2">
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="admin"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="pl-10"
                      required
                      data-testid="input-username"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      required
                      data-testid="input-password"
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full" data-testid="button-login">
                  Sign In
                </Button>
              </form>

              <div className="mt-6 bg-muted/30 rounded-lg p-4 border border-card-border">
                <p className="text-sm text-muted-foreground mb-2">
                  <strong className="text-foreground">Role-Based Access:</strong>
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Admin: Full platform access</li>
                  <li>• Manager: Department-specific dashboards</li>
                  <li>• Analyst: Read-only reports and analytics</li>
                  <li>• Operator: Real-time monitoring only</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
