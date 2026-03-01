import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Settings,
  User,
  ChevronLeft,
  Moon,
  Sun,
  Languages,
} from "lucide-react";
import { cn } from "@/lib/utils";
import grainGoldLogo from "@/assets/grain-gold-logo.png";
import { useTheme } from "@/contexts/ThemeContext";
import { useLang } from "@/contexts/LanguageContext";

interface AppHeaderProps {
  title?: string;
  showBack?: boolean;
  showLogo?: boolean;
  showNotifications?: boolean;
  showSettings?: boolean;
  showProfile?: boolean;
  showLangToggle?: boolean;
  showThemeToggle?: boolean;
  className?: string;
}

export function AppHeader({
  title,
  showBack = false,
  showLogo = true,
  showNotifications = true,
  showSettings = true,
  showProfile = true,
  showLangToggle = true,
  showThemeToggle = true,
  className,
}: AppHeaderProps) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { t, toggleLang } = useLang();

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border/50",
        className
      )}
    >
      <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">

        {/* LEFT SECTION */}
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl hover:bg-muted transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {showLogo && (
            <img
              src={grainGoldLogo}
              alt="Grain Gold"
              className="h-14 sm:h-16 md:h-18 w-auto drop-shadow-md"
            />
          )}

          {title && (
            <h1 className="text-xl font-semibold text-foreground">
              {title}
            </h1>
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-3">

          {/* Language */}
          {showLangToggle && (
            <button
              onClick={toggleLang}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 text-sm font-medium"
            >
              <Languages className="w-4 h-4" />
              {t("auth.lang")}
            </button>
          )}

          {/* Theme */}
          {showThemeToggle && (
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 text-sm font-medium"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-4 h-4" /> {t("theme.light")}
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" /> {t("theme.dark")}
                </>
              )}
            </button>
          )}

          {/* Notifications */}
          {showNotifications && (
            <button
              onClick={() => navigate("/notifications")}
              className="relative p-2 rounded-xl hover:bg-muted transition"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold rounded-full" />
            </button>
          )}

          {/* Settings */}
          {showSettings && (
            <button
              onClick={() => navigate("/settings")}
              className="p-2 rounded-xl hover:bg-muted transition"
            >
              <Settings className="w-5 h-5" />
            </button>
          )}

          {/* Profile */}
          {showProfile && (
            <button
              onClick={() => navigate("/profile")}
              className="p-2 rounded-full bg-muted hover:bg-muted/80 transition"
            >
              <User className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
