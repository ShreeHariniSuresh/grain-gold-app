import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { GoldButton } from "@/components/ui/GoldButton";
import { useLang } from "@/contexts/LanguageContext";

interface AddCalendarEventModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (event: {
    title: string;
    date: string;
    type: "sowing" | "irrigation" | "fertilizer" | "harvest";
  }) => void;
}

export default function AddCalendarEventModal({
  open,
  onClose,
  onAdd,
}: AddCalendarEventModalProps) {
  const { t } = useLang();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState<
    "sowing" | "irrigation" | "fertilizer" | "harvest"
  >("sowing");

  const handleAdd = () => {
    if (!title || !date) return;

    onAdd({ title, date, type });
    setTitle("");
    setDate("");
    setType("sowing");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/50 flex items-end justify-center"
        >
          <motion.div
            initial={{ y: 300 }}
            animate={{ y: 0 }}
            exit={{ y: 300 }}
            transition={{ type: "spring", damping: 20 }}
            className="w-full max-w-md bg-card rounded-t-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">
                {t("calendar.add_event")}
              </h3>
              <button onClick={onClose}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t("calendar.event_title")}
                className="w-full border rounded-xl px-4 py-2"
              />

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border rounded-xl px-4 py-2"
              />

              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full border rounded-xl px-4 py-2"
              >
                <option value="sowing">{t("calendar.sowing")}</option>
                <option value="irrigation">{t("calendar.irrigation")}</option>
                <option value="fertilizer">{t("calendar.fertilizer")}</option>
                <option value="harvest">{t("calendar.harvest")}</option>
              </select>

              <GoldButton onClick={handleAdd} className="w-full">
                {t("calendar.add_event")}
              </GoldButton>
            </div>
          </motion.div>
        </motion.div>
        )}
    </AnimatePresence>
  );
}