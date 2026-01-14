import { Link, useLocation } from "wouter";
import { Home, CheckSquare, Heart, Settings, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileLayoutProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
}

export default function MobileLayout({ children, hideBottomNav = false }: MobileLayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: CheckSquare, label: "Tasks", href: "/tasks" },
    { icon: Heart, label: "Spirit", href: "/spirituality" },
    // { icon: Settings, label: "Settings", href: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex justify-center bg-neutral-100">
      <div className="w-full max-w-md bg-background min-h-screen shadow-2xl relative flex flex-col">
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide">
          {children}
        </main>

        {/* Bottom Navigation */}
        {!hideBottomNav && (
          <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-md border-t border-border/50 px-6 py-3 flex justify-between items-center z-50">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <a className="flex flex-col items-center gap-1 group">
                    <div
                      className={cn(
                        "p-2 rounded-full transition-all duration-300",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground group-hover:text-foreground"
                      )}
                    >
                      <Icon className={cn("w-6 h-6", isActive && "fill-current")} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span
                      className={cn(
                        "text-[10px] font-medium transition-colors",
                        isActive ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {item.label}
                    </span>
                  </a>
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
