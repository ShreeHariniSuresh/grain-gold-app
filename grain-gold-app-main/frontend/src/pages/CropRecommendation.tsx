import React, { useState } from "react";
import { motion } from "framer-motion";
import { Droplets, Sun, MapPin, Thermometer, Sprout, TrendingUp } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { GoldButton } from "@/components/ui/GoldButton";
import { cn } from "@/lib/utils";
import { useLang } from "@/contexts/LanguageContext";

interface CropRecommendation {
  name: string;
  yieldEstimate: string;
  waterNeeded: string;
  growthPeriod: string;
  profitPotential: "High" | "Medium" | "Low";
  suitability: number;
}

const soilTypes = [
  "soil.clay",
  "soil.sandy",
  "soil.loamy",
  "soil.black",
  "soil.red",
  "soil.alluvial",
];

const seasons = [
  "season.kharif",
  "season.rabi",
  "season.zaid",
];

const waterOptions = [
  "water.rain_fed",
  "water.canal",
  "water.well",
  "water.drip",
];

export default function CropRecommendationPage() {
  const { t } = useLang();
  const [soilType, setSoilType] = useState("");
  const [season, setSeason] = useState("");
  const [water, setWater] = useState("");
  const [region] = useState("Tamil Nadu");
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);

  const handleSubmit = () => {
    const mockRecommendations: CropRecommendation[] = [
      {
        name: "Rice (Paddy)",
        yieldEstimate: "45-55 quintals/hectare",
        waterNeeded: "1200-1500mm",
        growthPeriod: "120-150 days",
        profitPotential: "High",
        suitability: 95,
      },
      {
        name: "Sugarcane",
        yieldEstimate: "70-80 tonnes/hectare",
        waterNeeded: "1500-2000mm",
        growthPeriod: "10-12 months",
        profitPotential: "High",
        suitability: 88,
      },
      {
        name: "Cotton",
        yieldEstimate: "15-20 quintals/hectare",
        waterNeeded: "700-1200mm",
        growthPeriod: "150-180 days",
        profitPotential: "Medium",
        suitability: 82,
      },
      {
        name: "Groundnut",
        yieldEstimate: "20-25 quintals/hectare",
        waterNeeded: "500-700mm",
        growthPeriod: "100-130 days",
        profitPotential: "Medium",
        suitability: 75,
      },
    ];
    setRecommendations(mockRecommendations);
    setShowResults(true);
  };

  const canSubmit = soilType && season && water;

  return (
    <AppLayout>
      <AppHeader title={t("feature.crop.title")} showBack />

      <div className="px-4 pb-6">
        {!showResults ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">

            {/* HEADER */}
            <div className="text-center mb-8">
              <h2 className="font-display text-xl font-semibold mb-2">
                {t("crop.find_best")}
              </h2>
              <p className="text-muted-foreground">
                {t("crop.ai_recommendations")}
              </p>
            </div>

            {/* REGION */}
            <div className="mb-6">
              <label className="flex items-center gap-2 text-sm font-medium mb-3">
                <MapPin className="w-4 h-4 text-gold" />
                {t("crop.region")}
              </label>
              <div className="p-4 rounded-xl bg-muted/30 border">
                <p className="font-medium">{region}</p>
                <p className="text-sm text-muted-foreground">
                  {t("crop.tropical_zone")}
                </p>
              </div>
            </div>

            {/* SOIL */}
            <div className="mb-6">
              <label className="flex items-center gap-2 text-sm font-medium mb-3">
                <Sprout className="w-4 h-4 text-gold" />
                {t("crop.soil_type")}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {soilTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSoilType(type)}
                    className={cn(
                      "p-3 rounded-xl text-sm font-medium",
                      soilType === type
                        ? "bg-gradient-gold text-forest shadow-gold"
                        : "bg-muted/50 text-muted-foreground"
                    )}
                  >
                    {t(type)}
                  </button>
                ))}
              </div>
            </div>

            {/* SEASON */}
            <div className="mb-6">
              <label className="flex items-center gap-2 text-sm font-medium mb-3">
                <Sun className="w-4 h-4 text-gold" />
                {t("crop.growing_season")}
              </label>
              <div className="space-y-2">
                {seasons.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSeason(s)}
                    className={cn(
                      "w-full p-4 rounded-xl flex items-center gap-3",
                      season === s
                        ? "bg-gradient-gold text-forest shadow-gold"
                        : "bg-muted/50 text-muted-foreground"
                    )}
                  >
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2",
                      season === s ? "border-forest" : "border-muted-foreground"
                    )}>
                      {season === s && <div className="w-2.5 h-2.5 bg-forest rounded-full" />}
                    </div>
                    {t(s)}
                  </button>
                ))}
              </div>
            </div>

            {/* WATER */}
            <div className="mb-8">
              <label className="flex items-center gap-2 text-sm font-medium mb-3">
                <Droplets className="w-4 h-4 text-gold" />
                {t("crop.water_availability")}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {waterOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => setWater(option)}
                    className={cn(
                      "p-3 rounded-xl text-sm font-medium",
                      water === option
                        ? "bg-gradient-gold text-forest shadow-gold"
                        : "bg-muted/50 text-muted-foreground"
                    )}
                  >
                    {t(option)}
                  </button>
                ))}
              </div>
            </div>

            <GoldButton onClick={handleSubmit} disabled={!canSubmit} className="w-full">
              {t("crop.get_recommendations")}
            </GoldButton>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">

            <div className="flex justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">
                  {t("crop.recommended_crops")}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {t("crop.based_on", {
                    soilType: t(soilType),
                    season: t(season),
                  })}
                </p>
              </div>
              <button onClick={() => setShowResults(false)} className="text-gold">
                {t("common.modify")} →
              </button>
            </div>

            {/* RESULTS */}
            <div className="space-y-4">
              {recommendations.map((crop, index) => (
                <motion.div key={crop.name} className="p-5 rounded-2xl bg-card border">
                  <h3 className="text-lg font-semibold">{crop.name}</h3>
                  <p>{crop.yieldEstimate}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}