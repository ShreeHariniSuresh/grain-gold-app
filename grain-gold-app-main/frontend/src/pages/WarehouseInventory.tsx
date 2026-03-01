import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Package, Plus, Trash2 } from "lucide-react";

import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { GoldButton } from "@/components/ui/GoldButton";
import { useAuth } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LanguageContext";

/* ---------------- TYPES ---------------- */

interface InventoryItem {
  id: string;
  crop: string;
  quantity: number; // in quintals
}

/* ---------------- COMPONENT ---------------- */

export default function WarehouseInventory() {
  const { user } = useAuth();
  const { t } = useLang();

  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [crop, setCrop] = useState("");
  const [quantity, setQuantity] = useState("");

  /* ---------------- LOAD INVENTORY ---------------- */

  useEffect(() => {
    const stored = localStorage.getItem("warehouse_inventory");
    if (stored) {
      setInventory(JSON.parse(stored));
    }
  }, []);

  /* ---------------- SAVE INVENTORY ---------------- */

  const saveInventory = (data: InventoryItem[]) => {
    setInventory(data);
    localStorage.setItem("warehouse_inventory", JSON.stringify(data));
  };

  /* ---------------- ADD ITEM ---------------- */

  const addItem = () => {
    if (!crop || !quantity || !user) return;

    const qty = Number(quantity);
    const used = user.usedCapacity || 0;
    const total = user.capacity || 0;

    if (used + qty > total) {
      alert(t("warehouse.capacity_exceeded"));
      return;
    }

    const newItem: InventoryItem = {
      id: crypto.randomUUID(),
      crop,
      quantity: qty,
    };

    const updatedInventory = [...inventory, newItem];

    const updatedUser = {
      ...user,
      usedCapacity: used + qty,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    localStorage.setItem(
      "warehouse_inventory",
      JSON.stringify(updatedInventory)
    );

    saveInventory(updatedInventory);
    setCrop("");
    setQuantity("");
    window.location.reload(); // sync dashboard (temporary)
  };

  /* ---------------- DELETE ITEM ---------------- */

  const deleteItem = (item: InventoryItem) => {
    if (!user) return;

    const updatedInventory = inventory.filter(
      (i) => i.id !== item.id
    );

    const updatedUser = {
      ...user,
      usedCapacity:
        (user.usedCapacity || 0) - item.quantity,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    localStorage.setItem(
      "warehouse_inventory",
      JSON.stringify(updatedInventory)
    );

    saveInventory(updatedInventory);
    window.location.reload();
  };

  return (
    <AppLayout>
      <AppHeader title={t("warehouse.inventory")} showBack />

      <div className="px-4 pb-6 space-y-6">
        {/* ADD INVENTORY */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 rounded-2xl bg-card border space-y-4"
        >
          <h2 className="font-semibold flex items-center gap-2">
            <Plus className="w-4 h-4" />
            {t("warehouse.add_inventory")}
          </h2>

          <input
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            placeholder={t("warehouse.crop_name")}
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder={t("warehouse.quantity")}
            className="w-full border rounded-xl px-4 py-3"
          />

          <GoldButton onClick={addItem} className="w-full">
            {t("common.add")}
          </GoldButton>
        </motion.div>

        {/* INVENTORY LIST */}
        <div className="space-y-3">
          {inventory.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center">
              {t("warehouse.no_inventory")}
            </p>
          ) : (
            inventory.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-muted/40 border flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-secondary" />
                  <div>
                    <p className="font-medium">{item.crop}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.quantity} {t("units.quintals")}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => deleteItem(item)}
                  className="text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </AppLayout>
  );
}
