import { Link } from "wouter";
import { Activity, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-6 w-6 text-primary" data-testid="icon-footer-logo" />
              <span className="font-bold text-lg text-foreground" data-testid="text-footer-logo">
                DataPlatform
              </span>
            </div>
            <p className="text-sm text-muted-foreground" data-testid="text-footer-description">
              Centralized industrial data management platform for real-time insights and analytics.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4" data-testid="heading-footer-dashboards">
              Dashboards
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/manufacturing">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-manufacturing">
                    Manufacturing
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/testing">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-testing">
                    Testing & Quality
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/field-service">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-field">
                    Field Service
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/sales">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-sales">
                    Sales Analytics
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4" data-testid="heading-footer-platform">
              Platform
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/pipeline">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-pipeline">
                    Data Pipeline
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/analytics">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-analytics">
                    Real-time Analytics
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/reports">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-reports">
                    Reports
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4" data-testid="heading-footer-contact">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" data-testid="icon-email" />
                <span data-testid="text-email">contact@dataplatform.com</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" data-testid="icon-phone" />
                <span data-testid="text-phone">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" data-testid="icon-location" />
                <span data-testid="text-location">San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          <p data-testid="text-copyright">
            © {currentYear} DataPlatform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
