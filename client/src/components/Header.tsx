import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, Menu, X, MapPin, FileText, Users } from "lucide-react";
import { Link, useLocation } from "wouter";

interface HeaderProps {
  isLoggedIn?: boolean;
  userRole?: "citizen" | "authority";
  userName?: string;
  onLoginClick?: () => void;
  onLogoutClick?: () => void;
}

export default function Header({
  isLoggedIn = false,
  userRole = "citizen",
  userName = "",
  onLoginClick,
  onLogoutClick,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const handleLoginClick = () => {
    console.log("Login clicked");
    onLoginClick?.();
  };

  const handleLogoutClick = () => {
    console.log("Logout clicked");
    onLogoutClick?.();
  };

  const getNavItems = () => {
    if (userRole === "authority") {
      return [
        { path: "/", label: "Home", icon: MapPin },
        { path: "/authority", label: "Resolve Issues", icon: FileText },
        { path: "/community", label: "Community", icon: Users },
      ];
    }
    return [
      { path: "/", label: "Home", icon: MapPin },
      { path: "/report", label: "Report Issue", icon: FileText },
      { path: "/community", label: "Community", icon: Users },
    ];
  };

  const navItems = getNavItems();

  return (
    <header className="bg-gradient-to-r from-primary via-primary/95 to-primary/90 text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" data-testid="link-home">
            <div className="flex items-center space-x-3 hover-elevate rounded-lg px-3 py-2 transition-colors">
              <div className="bg-white/10 p-2 rounded-lg">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl font-bold">CivicReport</h1>
                <span className="text-xs text-primary-foreground/80">Community First</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link key={path} href={path} data-testid={`link-${label.toLowerCase().replace(" ", "-")}`}>
                <div
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all hover-elevate ${
                    location === path
                      ? "bg-white/20 text-white"
                      : "text-primary-foreground/90 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{label}</span>
                </div>
              </Link>
            ))}
          </nav>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                {userRole === "authority" && (
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    Authority
                  </Badge>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary-foreground hover:bg-white/20"
                      data-testid="button-user-menu"
                    >
                      <User className="h-4 w-4 mr-2" />
                      {userName || "User"}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem data-testid="button-profile">
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogoutClick} data-testid="button-logout">
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Button
                variant="secondary"
                size="sm"
                className="bg-white/20 text-white border-white/30 hover:bg-white/30"
                onClick={handleLoginClick}
                data-testid="button-login"
              >
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-primary-foreground hover:bg-white/20"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-white/20">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link key={path} href={path} data-testid={`link-mobile-${label.toLowerCase().replace(" ", "-")}`}>
                <div
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all hover-elevate ${
                    location === path
                      ? "bg-white/20 text-white"
                      : "text-primary-foreground/90 hover:text-white"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{label}</span>
                </div>
              </Link>
            ))}
            <div className="pt-4 border-t border-white/20">
              {isLoggedIn ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 px-4 py-2">
                    <User className="h-5 w-5" />
                    <span>{userName || "User"}</span>
                    {userRole === "authority" && (
                      <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                        Authority
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-primary-foreground hover:bg-white/20"
                    onClick={handleLogoutClick}
                    data-testid="button-mobile-logout"
                  >
                    Logout
                  </Button>
                </div>
              ) : (
                <Button
                  variant="secondary"
                  className="w-full bg-white/20 text-white border-white/30 hover:bg-white/30"
                  onClick={handleLoginClick}
                  data-testid="button-mobile-login"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}