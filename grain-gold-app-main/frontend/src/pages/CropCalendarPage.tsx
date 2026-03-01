import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import EditableCalendarEvent from "@/components/calendar/EditableCalendarEvent";
import AddCalendarEventModal from "@/components/calendar/AddCalendarEventModal";
import { GoldButton } from "@/components/ui/GoldButton";
import { useAuth } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LanguageContext";
import { getWeatherByLocation } from "@/lib/weather";

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: "sowing" | "irrigation" | "fertilizer" | "harvest";
}

export default function CropCalendarPage() {
  const { user } = useAuth();
  const { t } = useLang();

  const [events, setEvents] = useState<CalendarEvent[]>([
  {
    id: "1",
    title: t("calendar.sowing"),
    date: "2026-02-12",
    type: "sowing",
  },
  {
    id: "2",
    title: t("calendar.irrigation"),
    date: "2026-02-15",
    type: "irrigation",
  },
]);

  const [openModal, setOpenModal] = useState(false);

  /* ---------------- WEATHER AUTO ADJUST ---------------- */

  useEffect(() => {
    if (!user?.location) return;

    getWeatherByLocation(user.location).then((weather) => {
      if (!weather) return;

      // Example rule:
      // If heavy rain → delay irrigation by 2 days
      if (weather.condition.includes("Rain")) {
        setEvents((prev) =>
          prev.map((e) =>
            e.type === "irrigation"
              ? {
                  ...e,
                  date: addDays(e.date, 2),
                }
              : e
          )
        );
      }
    });
  }, [user?.location]);

  /* ---------------- REMINDERS ---------------- */

  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    events.forEach((event) => {
      scheduleReminder(event);
    });
  }, [events]);

  /* ---------------- HANDLERS ---------------- */

  const addEvent = (event: Omit<CalendarEvent, "id">) => {
    setEvents((prev) => [
      ...prev,
      { ...event, id: Date.now().toString() },
    ]);
  };

  const updateDate = (id: string, newDate: string) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, date: newDate } : e))
    );
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <AppLayout>
      <AppHeader title={t("feature.calendar.title")} showBack />

      <div className="px-4 pb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">
            {t("calendar.your_schedule")}
          </h2>
          <GoldButton size="sm" onClick={() => setOpenModal(true)}>
            <Plus className="w-4 h-4 mr-1" />
            {t("calendar.add")}
          </GoldButton>
        </div>

        <div className="space-y-3">
          {events.length === 0 && (
            <p className="text-sm text-muted-foreground">
              {t("calendar.no_events")}
            </p>
          )}

          {events.map((event) => (
            <EditableCalendarEvent
              key={event.id}
              title={event.title}
              date={event.date}
              type={event.type}
              onDateChange={(d) => updateDate(event.id, d)}
              onDelete={() => deleteEvent(event.id)}
            />
          ))}
        </div>
      </div>

      <AddCalendarEventModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onAdd={addEvent}
      />
    </AppLayout>
  );
}

/* ---------------- HELPERS ---------------- */

function addDays(date: string, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function scheduleReminder(event: CalendarEvent) {
  const eventTime = new Date(event.date).getTime();
  const now = Date.now();
  const diff = eventTime - now - 6 * 60 * 60 * 1000; // 6 hrs before

  if (diff <= 0) return;

  setTimeout(() => {
    if (Notification.permission === "granted") {
      new Notification("🌾 Crop Calendar Reminder", {
        body: `${event.title} (${event.type}) today`,
      });
    }
  }, diff);
}
