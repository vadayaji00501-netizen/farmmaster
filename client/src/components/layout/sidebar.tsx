import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Cloud,
  Sprout,
  DollarSign,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/fields", icon: MapPin, label: "Fields" },
  { href: "/weather", icon: Cloud, label: "Weather" },
  { href: "/crops", icon: Sprout, label: "Crops" },
  { href: "/finances", icon: DollarSign, label: "Finances" },
];

export function Sidebar() {
  const [location] = useLocation();
  const { logoutMutation } = useAuth();

  return (
    <div className="flex flex-col w-64 bg-background border-r min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Farm Manager</h1>
      </div>

      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;

          return (
            <Link key={item.href} href={item.href}>
              <a
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </a>
            </Link>
          );
        })}
      </nav>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => logoutMutation.mutate()}
      >
        <LogOut className="h-5 w-5 mr-2" />
        Logout
      </Button>
    </div>
  );
}
