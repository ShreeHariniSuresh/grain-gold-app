import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoldButton } from "@/components/ui/GoldButton";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { useLang } from "@/contexts/LanguageContext";

export default function ProfileScreen() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const { t } = useLang();

  const [location, setLocation] = useState(user?.location || "");
  const [acres, setAcres] = useState(user?.acres?.toString() || "");
  const [mainCrop, setMainCrop] = useState(user?.mainCrop || "");

  if (!user) return null;

  const handleSave = () => {
    updateProfile({
      location,
      acres: Number(acres),
      mainCrop,
    });
    navigate("/dashboard");
  };

  return (
    <AppLayout>
      <AppHeader showBack />

      <div className="p-4 max-w-md mx-auto">
        <h1 className="text-xl font-bold mb-4">{t("profile.edit")}</h1>

        <div className="space-y-4">
          <Input
            placeholder={t("common.location")}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <Input
            type="number"
            placeholder={t("farmer.acres")}
            value={acres}
            onChange={(e) => setAcres(e.target.value)}
          />

          <Input
            placeholder={t("farmer.mainCrop")}
            value={mainCrop}
            onChange={(e) => setMainCrop(e.target.value)}
          />

          <GoldButton className="w-full" onClick={handleSave}>
            {t("profile.save_changes")}
          </GoldButton>
        </div>
      </div>
    </AppLayout>
  );
}
