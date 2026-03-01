import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Package,
  PieChart,
  TrendingUp,
} from "lucide-react";

import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { useAuth } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LanguageContext";

/* ---------------- TYPES ---------------- */

interface InventoryItem {
  id: string;
  crop: string;
  quantity: number; // quintals
}

/* ---------------- COMPONENT ---------------- */

export default function WarehouseAnalytics() {
  const { user } = useAuth();
  const { t } = useLang();

  const [inventory, setInventory] = useState<InventoryItem[]>([]);

  if (!user) return null;

  /* ---------------- LOAD INVENTORY ---------------- */

  useEffect(() => {
    const stored = localStorage.getItem("warehouse_inventory");
    if (stored) {
      setInventory(JSON.parse(stored));
    }
  }, []);

  /* ---------------- CALCULATIONS ---------------- */

  const totalCapacity = user.capacity || 0;
  const usedCapacity = user.usedCapacity || 0;
  const freeCapacity = totalCapacity - usedCapacity;

  const occupancyPercent =
    totalCapacity > 0
      ? Math.round((usedCapacity / totalCapacity) * 100)
      : 0;

  /* Crop-wise aggregation */
  const cropStats = inventory.reduce<Record<string, number>>(
    (acc, item) => {
      acc[item.crop] = (acc[item.crop] || 0) + item.quantity;
      return acc;
    },
    {}
  );

  return (
    <AppLayout>
      <AppHeader title={t("warehouse.analytics")} showBack />

      <div className="px-4 pb-6 space-y-6">
        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-2 gap-4">
          <AnalyticsCard
            icon={Package}
            label={t("warehouse.capacity.total")}
            value={`${totalCapacity}`}
            unit={t("units.quintals")}
          />

          <AnalyticsCard
            icon={TrendingUp}
            label={t("warehouse.capacity.used")}
            value={`${usedCapacity}`}
            unit={t("units.quintals")}
          />

          <AnalyticsCard
            icon={PieChart}
            label={t("warehouse.capacity.available")}
            value={`${freeCapacity}`}
            unit={t("units.quintals")}
          />

          <AnalyticsCard
            icon={BarChart3}
            label={t("warehouse.capacity.occupancy")}
            value={`${occupancyPercent}%`}
          />
        </div>

        {/* OCCUPANCY BAR */}
        <div className="p-5 rounded-2xl bg-card border">
          <h3 className="font-semibold mb-3">
            {t("warehouse.storage_usage")}
          </h3>

          <div className="h-4 rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full bg-gold"
              initial={{ width: 0 }}
              animate={{ width: `${occupancyPercent}%` }}
              transition={{ duration: 1 }}
            />
          </div>

          <p className="text-sm text-muted-foreground mt-2">
            {occupancyPercent}% {t("warehouse.capacity.used")}
          </p>
        </div>

        {/* CROP-WISE STORAGE */}
        <div className="p-5 rounded-2xl bg-card border">
          <h3 className="font-semibold mb-4">
            {t("warehouse.crop_distribution")}
          </h3>

          {Object.keys(cropStats).length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("warehouse.no_inventory")}
            </p>
          ) : (
            <div className="space-y-3">
              {Object.entries(cropStats).map(([crop, qty]) => (
                <div
                  key={crop}
                  className="flex justify-between items-center p-3 rounded-xl bg-muted/50 border"
                >
                  <span className="font-medium">{crop}</span>
                  <span className="text-sm text-muted-foreground">
                    {qty} {t("units.quintals")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

/* ---------------- SMALL CARD ---------------- */

function AnalyticsCard({
  icon: Icon,
  label,
  value,
  unit,
}: {
  icon: any;
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className="p-4 rounded-xl bg-muted/40 border flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
        <Icon className="w-5 h-5 text-gold" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-semibold">
          {value} {unit}
        </p>
      </div>
    </div>
  );
}