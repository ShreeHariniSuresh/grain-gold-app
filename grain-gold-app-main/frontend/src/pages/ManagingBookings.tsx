import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { GoldButton } from "@/components/ui/GoldButton";
import { useAuth } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LanguageContext";

/* ---------------- TYPES ---------------- */

interface Booking {
  id: string;
  farmerName: string;
  crop: string;
  quantity: number;
  status: "pending" | "approved" | "rejected";
}

/* ---------------- COMPONENT ---------------- */

export default function ManagingBookings() {
  const { user, setUser } = useAuth();
  const { t } = useLang();

  const [bookings, setBookings] = useState<Booking[]>([]);

  /* ---------------- LOAD DEMO BOOKINGS ---------------- */

  useEffect(() => {
    const stored = localStorage.getItem("warehouse_bookings");

    if (stored) {
      setBookings(JSON.parse(stored));
    } else {
      const demoBookings: Booking[] = [
        {
          id: "1",
          farmerName: "Raj Kumar",
          crop: "Rice",
          quantity: 50,
          status: "pending",
        },
        {
          id: "2",
          farmerName: "Anita Devi",
          crop: "Wheat",
          quantity: 30,
          status: "pending",
        },
      ];

      setBookings(demoBookings);
      localStorage.setItem(
        "warehouse_bookings",
        JSON.stringify(demoBookings)
      );
    }
  }, []);

  /* ---------------- SAVE BOOKINGS ---------------- */

  const saveBookings = (data: Booking[]) => {
    setBookings(data);
    localStorage.setItem("warehouse_bookings", JSON.stringify(data));
  };

  /* ---------------- APPROVE ---------------- */

  const approveBooking = (booking: Booking) => {
  if (!user) return;

  const updatedBookings: Booking[] = bookings.map((b) =>
    b.id === booking.id ? { ...b, status: "approved" } : b
  );

  const updatedUser = {
    ...user,
    usedCapacity: (user.usedCapacity ?? 0) + booking.quantity,
  };

  // save both
  localStorage.setItem("warehouse_bookings", JSON.stringify(updatedBookings));
  localStorage.setItem("user", JSON.stringify(updatedUser));

  setBookings(updatedBookings);
  window.location.reload(); // demo refresh
};


  /* ---------------- REJECT ---------------- */

  const rejectBooking = (booking: Booking) => {
  const updatedBookings: Booking[] = bookings.map((b) =>
    b.id === booking.id ? { ...b, status: "rejected" } : b
  );

  saveBookings(updatedBookings);
};


  /* ---------------- UI ---------------- */

  return (
    <AppLayout>
      <AppHeader title={t("warehouse.bookings")} showBack />

      <div className="px-4 pb-6">
        {bookings.length === 0 ? (
          <p className="text-muted-foreground">
            {t("warehouse.no_bookings")}
          </p>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-card border shadow-soft"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold">
                      {booking.farmerName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {booking.crop} • {booking.quantity} quintals
                    </p>
                    <p className="text-xs mt-1">
                      Status:{" "}
                      <span className="font-medium capitalize">
                        {booking.status}
                      </span>
                    </p>
                  </div>

                  {booking.status === "pending" && (
                    <div className="flex gap-2">
                      <GoldButton
                        size="sm"
                        onClick={() => approveBooking(booking)}
                      >
                        <Check className="w-4 h-4" />
                      </GoldButton>

                      <button
                        onClick={() => rejectBooking(booking)}
                        className="px-3 py-2 rounded-lg border"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
