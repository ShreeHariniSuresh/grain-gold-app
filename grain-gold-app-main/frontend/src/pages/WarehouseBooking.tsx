import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Star, Warehouse, Filter, ChevronRight, Calendar, Package } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { GoldButton } from "@/components/ui/GoldButton";
import { useLang } from "@/contexts/LanguageContext";

interface WarehouseItem {
  id: string;
  name: string;
  location: string;
  distance: string;
  rating: number;
  reviews: number;
  capacity: number;
  available: number;
  pricePerQuintal: number;
  features: string[];
  image: string;
}

const mockWarehouses: WarehouseItem[] = [
  {
    id: "1",
    name: "Golden Grain Storage",
    location: "Thanjavur, Tamil Nadu",
    distance: "5.2 km",
    rating: 4.8,
    reviews: 124,
    capacity: 5000,
    available: 1200,
    pricePerQuintal: 45,
    features: ["Climate Control", "CCTV", "24/7 Security"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
  },
  {
    id: "2",
    name: "Kaveri Agro Warehouse",
    location: "Trichy, Tamil Nadu",
    distance: "12.8 km",
    rating: 4.5,
    reviews: 89,
    capacity: 3000,
    available: 800,
    pricePerQuintal: 38,
    features: ["Pest Control", "CCTV", "Loading Dock"],
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800",
  },
  {
    id: "3",
    name: "Farmers Hub Storage",
    location: "Madurai, Tamil Nadu",
    distance: "18.5 km",
    rating: 4.6,
    reviews: 156,
    capacity: 8000,
    available: 3500,
    pricePerQuintal: 42,
    features: ["Climate Control", "Insurance", "Weighbridge"],
    image: "https://images.unsplash.com/photo-1565891741441-64926e441838?w=800",
  },
];

export default function WarehouseBooking() {
  const { t } = useLang();
  const [selectedWarehouse, setSelectedWarehouse] = useState<WarehouseItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showBookingModal, setShowBookingModal] = useState(false);

  return (
    <AppLayout>
      <AppHeader title={t("warehouse.find")} showBack />

      <div className="px-4 pb-6">
        <div className="flex gap-2 mt-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder={t("warehouse.search_location")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-xl bg-muted/50 border border-border/50 focus:outline-none focus:border-gold/50"
            />
          </div>
          <button className="h-12 w-12 rounded-xl bg-muted/50 border border-border/50 flex items-center justify-center hover:bg-muted transition-colors">
            <Filter className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 text-gold" />
          <span>
            {t("warehouse.showing_near")}{" "}
            <span className="text-foreground font-medium">Thanjavur</span>
          </span>
        </div>

        <div className="space-y-4">
          {mockWarehouses.map((warehouse, index) => (
            <motion.div
              key={warehouse.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedWarehouse(warehouse)}
              className="rounded-2xl bg-card shadow-premium border border-border/30 overflow-hidden cursor-pointer hover:shadow-gold transition-shadow"
            >
              <div className="relative h-40">
                <img src={warehouse.image} alt={warehouse.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/60 text-white text-xs font-medium flex items-center gap-1">
                  <Star className="w-3 h-3 fill-gold text-gold" />
                  {warehouse.rating}
                </div>
                <div className="absolute bottom-3 left-3 px-2 py-1 rounded-lg bg-black/60 text-white text-xs">
                  {warehouse.distance}
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{warehouse.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {warehouse.location}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Warehouse className="w-4 h-4 text-gold" />
                    <span className="text-foreground font-medium">{warehouse.available}</span>
                    <span className="text-muted-foreground">/ {warehouse.capacity} Q</span>
                  </div>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-gold rounded-full"
                      style={{ width: `${(warehouse.available / warehouse.capacity) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {warehouse.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-2 py-1 rounded-full bg-secondary/10 text-secondary text-xs"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/30">
                  <div>
                    <span className="text-xl font-bold text-gold">₹{warehouse.pricePerQuintal}</span>
                    <span className="text-sm text-muted-foreground">/{t("warehouse.per_quintal_month")}</span>
                  </div>
                  <GoldButton
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedWarehouse(warehouse);
                      setShowBookingModal(true);
                    }}
                  >
                    {t("warehouse.book_now")}
                  </GoldButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {showBookingModal && selectedWarehouse && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-end">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              className="w-full bg-card rounded-t-[2rem] p-6 pb-safe"
            >
              <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6" />

              <h2 className="font-display text-xl font-bold text-foreground mb-4">
                {t("warehouse.book_storage_at")} {selectedWarehouse.name}
              </h2>

              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-xl bg-muted/50 flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gold" />
                  <div>
                    <p className="text-sm text-muted-foreground">{t("warehouse.storage_duration")}</p>
                    <p className="font-medium text-foreground">3 {t("time.months")} (Oct - Dec 2024)</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-muted/50 flex items-center gap-3">
                  <Package className="w-5 h-5 text-gold" />
                  <div>
                    <p className="text-sm text-muted-foreground">{t("warehouse.quantity")}</p>
                    <p className="font-medium text-foreground">50 {t("units.quintals")}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gold/10 border border-gold/30 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t("warehouse.total_cost")}</span>
                  <span className="text-2xl font-bold text-gold">
                    ₹{selectedWarehouse.pricePerQuintal * 50 * 3}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {selectedWarehouse.pricePerQuintal} × 50 {t("units.quintals")} × 3 {t("time.months")}
                </p>
              </div>

              <div className="flex gap-3">
                <GoldButton variant="outline" className="flex-1" onClick={() => setShowBookingModal(false)}>
                  {t("common.cancel")}
                </GoldButton>
                <GoldButton className="flex-1">{t("warehouse.confirm_booking")}</GoldButton>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
