import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Thermometer,
  Droplets,
  Wind,
  DoorOpen,
  AlertTriangle,
} from "lucide-react";

import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { useLang } from "@/contexts/LanguageContext";

/* ---------------- TYPES ---------------- */

interface SensorData {
  temperature: number; // °C
  humidity: number;    // %
  gasLevel: number;    // ppm
  doorOpen: boolean;
}

/* ---------------- COMPONENT ---------------- */

export default function WarehouseMonitoring() {
  const { t } = useLang();

  const [data, setData] = useState<SensorData>({
    temperature: 26,
    humidity: 62,
    gasLevel: 180,
    doorOpen: false,
  });

  /* -------- Mock live updates -------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        temperature: +(prev.temperature + (Math.random() - 0.5)).toFixed(1),
        humidity: Math.min(
          100,
          Math.max(40, prev.humidity + Math.round(Math.random() * 2 - 1))
        ),
        gasLevel: Math.max(100, prev.gasLevel + Math.round(Math.random() * 5 - 2)),
        doorOpen: Math.random() > 0.9 ? !prev.doorOpen : prev.doorOpen,
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const isAlert =
    data.temperature > 35 ||
    data.humidity > 80 ||
    data.gasLevel > 300 ||
    data.doorOpen;

  return (
    <AppLayout>
      <AppHeader title={t("warehouse.feature.monitoring.title")} showBack />

      <div className="px-4 pb-6 space-y-6">
        {/* ALERT */}
        {isAlert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 rounded-xl bg-destructive/10 border border-destructive text-destructive flex items-center gap-2"
          >
            <AlertTriangle className="w-5 h-5" />
            <span className="text-sm">
              {t("warehouse.monitoring.alert")}
            </span>
          </motion.div>
        )}

        {/* SENSOR CARDS */}
        <div className="grid grid-cols-2 gap-4">
          <SensorCard
            icon={Thermometer}
            label={t("warehouse.monitoring.temperature")}
            value={`${data.temperature} °C`}
            warning={data.temperature > 35}
          />

          <SensorCard
            icon={Droplets}
            label={t("warehouse.monitoring.humidity")}
            value={`${data.humidity}%`}
            warning={data.humidity > 80}
          />

          <SensorCard
            icon={Wind}
            label={t("warehouse.monitoring.gas")}
            value={`${data.gasLevel} ppm`}
            warning={data.gasLevel > 300}
          />

          <SensorCard
            icon={DoorOpen}
            label={t("warehouse.monitoring.door")}
            value={
              data.doorOpen
                ? t("warehouse.monitoring.open")
                : t("warehouse.monitoring.closed")
            }
            warning={data.doorOpen}
          />
        </div>

        {/* INFO */}
        <div className="p-4 rounded-xl bg-muted/40 border text-sm text-muted-foreground">
          {t("warehouse.monitoring.note")}
        </div>
      </div>
    </AppLayout>
  );
}

/* ---------------- SENSOR CARD ---------------- */

function SensorCard({
  icon: Icon,
  label,
  value,
  warning,
}: {
  icon: any;
  label: string;
  value: string;
  warning?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-2xl border ${
        warning
          ? "bg-destructive/10 border-destructive"
          : "bg-card border-border/30"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            warning ? "bg-destructive/20" : "bg-gold/20"
          }`}
        >
          <Icon
            className={`w-5 h-5 ${
              warning ? "text-destructive" : "text-gold"
            }`}
          />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="font-semibold">{value}</p>
        </div>
      </div>
    </motion.div>
  );
}