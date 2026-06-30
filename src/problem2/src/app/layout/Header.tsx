import { Link, useLocation } from "react-router-dom";
import { ArrowLeftRight, History } from "lucide-react";
import { ThemeToggle } from "../../shared/components/ThemeToggle";

const navLinks = [
  { to: "/", label: "Exchange", icon: ArrowLeftRight },
  { to: "/history", label: "History", icon: History },
];

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <nav aria-label="Main navigation" className="flex items-center gap-1">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              aria-current={pathname === to ? "page" : undefined}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === to
                  ? "bg-primary/10 text-primary"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
