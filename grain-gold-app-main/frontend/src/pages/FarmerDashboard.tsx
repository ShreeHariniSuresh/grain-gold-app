import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ScanLine,
  Sprout,
  MessageCircle,
  Users,
  Warehouse,
  Calendar,
  MapPin,
} from "lucide-react";

import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { useAuth } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LanguageContext";
import { getWeatherByLocation, getWeatherEmoji, WeatherData } from "@/lib/weather";
import { useTranslation } from "react-i18next";
export default function FarmerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const normalizedLocation = user.location
  ?.split(",")[0]        // take only first part
  .trim()                // remove extra spaces
  .toLowerCase();        // match your JSON key
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const { t } = useTranslation();
  useEffect(() => {
    if (user?.location) {
      setLoadingWeather(true);
      getWeatherByLocation(user.location).then((data) => {
        setWeather(data);
        setLoadingWeather(false);
      });
    } else {
      setLoadingWeather(false);
    }
  }, [user?.location]);

  if (!user) return null;

  const features = [
    {
      icon: ScanLine,
      title: t("feature.pest.title"),
      description: t("feature.pest.desc"),
      path: "/pest-detection",
      badge: "AI",
    },
    {
      icon: Sprout,
      title: t("feature.crop.title"),
      description: t("feature.crop.desc"),
      path: "/crop-recommendation",
    },
    {
      icon: MessageCircle,
      title: t("feature.chat.title"),
      description: t("feature.chat.desc"),
      path: "/chat",
      badge: t("common.new"),
    },
    {
      icon: Users,
      title: t("feature.community.title"),
      description: t("feature.community.desc"),
      path: "/community",
    },
    {
      icon: Warehouse,
      title: t("feature.warehouse.title"),
      description: t("feature.warehouse.desc"),
      path: "/warehouse-booking",
    },
    {
      icon: Calendar,
      title: t("feature.calendar.title"),
      description: t("feature.calendar.desc"),
      path: "/calendar",
    },
  ];

  return (
    <AppLayout>
      <AppHeader showLogo showNotifications showSettings />

      <div className="px-4 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 mb-4"
        >
          <p className="text-muted-foreground text-sm">{t("dashboard.welcome")}</p>
          <h1 className="text-2xl font-bold">{user.name || t("dashboard.default_farmer")} 👋</h1>
        </motion.div>

        <div className="p-4 rounded-2xl bg-muted/40 border mb-6">
          <h3 className="font-semibold mb-3">🌾 {t("ui.farmer_profile")}</h3>
          <div className="text-sm space-y-1">
            <p>
              <b>{t("common.name")}:</b> {user.name || "—"}
            </p>
            <p>{t(`location.${normalizedLocation}`)}</p>
            <p>
              <b>{t("ui.land")}:</b> {user.acres !== undefined ? `${user.acres} ${t("ui.acres")}` : "—"}
            </p>
            <p>
              {user.mainCrop ? t(`crops.${user.mainCrop}`) : "—"}
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 rounded-2xl bg-gradient-gold shadow-gold mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {user.location || t("weather.location_not_set")}
                </span>
              </div>

              {loadingWeather ? (
                <div className="animate-pulse">
                  <div className="h-10 w-20 bg-white/20 rounded mb-2" />
                  <div className="h-4 w-32 bg-white/20 rounded" />
                </div>
              ) : weather ? (
                <>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{weather.temperature}°C</span>
                    <span className="text-sm">{t(weather.condition)}</span>
                  </div>

                  <div className="text-xs mt-2 space-y-1">
                    <p>💧 {t("weather.humidity")}: {weather.humidity}%</p>
                    <p>💨 {t("weather.wind")}: {weather.windSpeed}kmph</p>
                    <p>🌡️ {t("weather.feelsLike")}: {weather.feelsLike}°C</p>
                  </div>
                </>
              ) : (
                <div>
                  <p className="text-sm text-white/70">{t("weather.unable")}</p>
                </div>
              )}
            </div>

            <div className="text-5xl">{weather ? getWeatherEmoji(weather.condition) : "🌡️"}</div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="p-4 rounded-xl bg-card border">
            <p className="text-xs text-muted-foreground">{t("dashboard.stats.acres")}</p>
            <p className="text-xl font-bold">{user.acres !== undefined ? `${user.acres}` : "—"}</p>
          </div>

          <div className="p-4 rounded-xl bg-card border">
            <p className="text-xs text-muted-foreground">{t("farmer.mainCrop")}</p>
            {user.mainCrop ? t(`crops.${user.mainCrop}`) : "—"}
          </div>
        </div>

        <h2 className="text-lg font-semibold mb-4">{t("dashboard.quickActions")}</h2>

        <div className="grid grid-cols-2 gap-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.path}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                badge={feature.badge}
                onClick={() => navigate(feature.path)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
