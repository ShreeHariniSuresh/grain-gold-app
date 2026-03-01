import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Package,
  Calendar,
  Thermometer,
  BarChart3,
  Plus,
  MapPin,
  Warehouse as WarehouseIcon,
  Wrench,
} from "lucide-react";

import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { GoldButton } from "@/components/ui/GoldButton";
import { useAuth } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LanguageContext";

export default function WarehouseDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLang();

  if (!user) return null;

const totalCapacity = Number(user.capacity || 0);
  const usedCapacity = Number(user.usedCapacity || 0);
const occupiedPercent =
  totalCapacity > 0
    ? Math.round((usedCapacity / totalCapacity) * 100)
    : 0;

  

  const features = [
    {
      icon: Calendar,
      title: t("warehouse.feature.bookings.title"),
      description: t("warehouse.feature.bookings.desc"),
      path: "/bookings",
      badge: t("warehouse.feature.bookings.badge"),
    },
    {
      icon: Package,
      title: t("warehouse.feature.inventory.title"),
      description: t("warehouse.feature.inventory.desc"),
      path: "/inventory",
    },
    {
      icon: Thermometer,
      title: t("warehouse.feature.monitoring.title"),
      description: t("warehouse.feature.monitoring.desc"),
      path: "/monitoring",
      badge: "IoT",
    },
    {
      icon: BarChart3,
      title: t("warehouse.feature.analytics.title"),
      description: t("warehouse.feature.analytics.desc"),
      path: "/analytics",
    },
  ];

  const recentBookings = [
    {
      id: 1,
      farmer: "Raj Kumar",
      crop: t("crops.rice"),
      quantity: "50",
      date: t("time.today"),
    },
    {
      id: 2,
      farmer: "Anita Devi",
      crop: t("crops.wheat"),
      quantity: "30",
      date: t("time.yesterday"),
    },
  ];

  function setEditOpen(arg0: boolean): void {
    throw new Error("Function not implemented.");
  }

  return (
    <AppLayout>
      <AppHeader showLogo showNotifications showSettings />

      <div className="px-4 pb-6">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 mb-6"
        >
          <p className="text-muted-foreground text-sm">
            {t("dashboard.welcome")}
          </p>
          <h1 className="font-display text-2xl font-bold">
            {user.warehouseName || t("warehouse.default_name")} 👋
          </h1>
        </motion.div>

        {/* WAREHOUSE DETAILS */}
        <div className="p-5 rounded-2xl bg-muted/40 border mb-6 space-y-3">
          <h3 className="font-semibold flex items-center gap-2">
            <WarehouseIcon className="w-4 h-4" />
            {t("warehouse.details")}
          </h3>

          <div className="text-sm space-y-2">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <b>{t("common.location")}:</b> {user.location || "—"}
            </p>

            <p className="flex items-center gap-2">
              <Package className="w-4 h-4 text-muted-foreground" />
              <b>{t("warehouse.capacity")}:</b>{" "}
              {user.capacity
                ? `${user.capacity} ${t("units.quintals")}`
                : "—"}
            </p>

            <p>
  <b>{t("warehouse.facilities")}:</b>{" "}
  {user.facilities?.length
    ? user.facilities.join(", ")
    : "—"}
</p>

          </div>
        </div>

        {/* CAPACITY CARD */}
        <div className="flex items-center justify-between mb-4">
  <div>
    <p className="text-sm text-forest/70">
      {t("warehouse.capacity.total")}
    </p>
    <p className="text-3xl font-bold text-forest">
      {totalCapacity || "—"}
    </p>
    <p className="text-sm text-forest/70">
      {t("units.quintals")}
    </p>
  </div>

  {/* EDIT BUTTON – only warehouse owner */}
  {user.role === "warehouse_owner" && (
    <button
      onClick={() => setEditOpen(true)}
      className="text-sm text-forest underline"
    >
      {t("common.edit")}
    </button>
  )}
</div>


        {/* FEATURE CARDS */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {features.map((f) => (
            <FeatureCard
              key={f.path}
              icon={f.icon}
              title={f.title}
              description={f.description}
              badge={f.badge}
              onClick={() => navigate(f.path)}
            />
          ))}
        </div>

        {/* RECENT BOOKINGS */}
        <div className="p-5 rounded-2xl bg-muted/40 border">
          <div className="flex justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {t("warehouse.recent_bookings")}
            </h3>
            <GoldButton size="sm" onClick={() => navigate("/bookings")}>
              {t("common.view_all")}
            </GoldButton>
          </div>

          <div className="space-y-3">
            {recentBookings.map((b) => (
              <div
                key={b.id}
                className="p-3 rounded-lg bg-muted/50 border flex justify-between"
              >
                <div>
                  <p className="font-medium">{b.farmer}</p>
                  <p className="text-sm text-muted-foreground">
                    {b.crop} • {b.quantity} {t("units.quintals")}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">{b.date}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <GoldButton className="w-full">
            <Plus className="w-5 h-5" />
            {t("warehouse.add_storage_unit")}
          </GoldButton>
        </div>
      </div>
    </AppLayout>
  );
}