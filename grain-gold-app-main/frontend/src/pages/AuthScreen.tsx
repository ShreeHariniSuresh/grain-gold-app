import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  EyeOff,
  Sprout,
  Warehouse,
  Languages,
  Moon,
  Sun,
} from "lucide-react";

import { GoldButton } from "@/components/ui/GoldButton";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { UserRole } from "@/types/auth";
import grainGoldLogo from "@/assets/grain-gold-logo.png";
import { cn } from "@/lib/utils";
import { useLang } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";


/* ---------------- TYPES ---------------- */

type AuthMode =
  | "login"
  | "register"
  | "role-select"
  | "farmer-form"
  | "warehouse-form";

/* ---------------- COMPONENT ---------------- */

export default function AuthScreen() {
  const navigate = useNavigate();
  const { login, register, isLoading } = useAuth();
  const { t, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();

  const [mode, setMode] = useState<AuthMode>("login");
  const [loginRole, setLoginRole] = useState<UserRole>("farmer");
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  /* -------- Farmer fields -------- */
  const [location, setLocation] = useState("");
  const [acres, setAcres] = useState("");
  const [mainCrop, setMainCrop] = useState("");

  /* -------- Warehouse fields -------- */
  const [warehouseName, setWarehouseName] = useState("");
  const [warehouseLocation, setWarehouseLocation] = useState("");
  const [capacity, setCapacity] = useState("");
const [facilities, setFacilities] = useState<string[]>([]);
const [detectingFarmerLocation, setDetectingFarmerLocation] = useState(false);
const [detectingWarehouseLocation, setDetectingWarehouseLocation] = useState(false);


  /* ---------------- LOGIN ---------------- */

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await login(email, password, loginRole);
      navigate("/dashboard");
    } catch {
      setError(t("auth.error.invalid"));
    }
  };

  /* ---------------- REGISTER BASIC ---------------- */

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t("auth.error.name"));
      return;
    }
    setMode("role-select");
  };

  /* ---------------- ROLE SELECT ---------------- */

  const handleRoleSelect = () => {
    if (!selectedRole) {
      setError(t("auth.error.role"));
      return;
    }

    setMode(
      selectedRole === "farmer" ? "farmer-form" : "warehouse-form"
    );
  };

  /* ---------------- FINAL REGISTER ---------------- */

  const submitRegistration = async (data: any) => {
    setError("");
    try {
      await register(email, password, name, selectedRole!, data);
      navigate("/dashboard");
    } catch {
      setError(t("auth.error.failed"));
    }
  };
const autoDetectLocation = async (
  setLocationFn: (val: string) => void,
  setDetectingFn: (val: boolean) => void
) => {
  if (!navigator.geolocation) return;

  setDetectingFn(true);

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`
        );
        const data = await res.json();

        const district =
          data.address?.county ||
          data.address?.city ||
          data.address?.town ||
          "";

        const state = data.address?.state || "";

        setLocationFn(`${district}, ${state}`.trim());
      } catch (err) {
        console.error(err);
      } finally {
        setDetectingFn(false);
      }
    },
    () => setDetectingFn(false)
  );
};

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-gradient-hero flex flex-col">
      {/* HEADER */}
      <div className="relative flex flex-col items-center pt-10 pb-6">
        <div className="absolute top-4 right-4 flex gap-3">
          <button
            onClick={toggleLang}
            className="px-5 py-2.5 rounded-xl bg-muted/80 flex gap-2"
          >
            <Languages className="w-5 h-5" />
            {t("auth.lang")}
          </button>

          <button
            onClick={toggleTheme}
            className="px-5 py-2.5 rounded-xl bg-muted/80 flex gap-2"
          >
            {theme === "dark" ? <Sun /> : <Moon />}
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>

        <motion.img
          src={grainGoldLogo}
          className="w-72"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        />
      </div>

      {/* CARD */}
      <motion.div className="flex-1 bg-card rounded-t-[2rem] px-6 pt-8">
        <AnimatePresence mode="wait">

          {/* LOGIN / REGISTER */}
          {(mode === "login" || mode === "register") && (
            <motion.div key="auth" className="max-w-sm mx-auto">
              <h1 className="text-2xl font-bold text-center mb-4">
                {mode === "login"
                  ? t("auth.login.title")
                  : t("auth.register.title")}
              </h1>

              <form
                onSubmit={mode === "login" ? handleLogin : handleRegister}
                className="space-y-4"
              >
                {mode === "register" && (
                  <Input
                    placeholder={t("auth.name")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                )}

                {mode === "login" && (
                  <div className="flex gap-3">
                    <LoginRoleButton
                      icon={Sprout}
                      label={t("auth.role.farmer")}
                      active={loginRole === "farmer"}
                      onClick={() => setLoginRole("farmer")}
                    />
                    <LoginRoleButton
                      icon={Warehouse}
                      label={t("auth.role.warehouse")}
                      active={loginRole === "warehouse_owner"}
                      onClick={() => setLoginRole("warehouse_owner")}
                    />
                  </div>
                )}

                <Input
                  type="email"
                  placeholder={t("auth.email")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder={t("auth.password")}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>

                {error && (
                  <p className="text-destructive text-sm text-center">
                    {error}
                  </p>
                )}

                <GoldButton type="submit" className="w-full" disabled={isLoading}>
                  {mode === "login"
                    ? t("auth.login.button")
                    : t("auth.continue")}
                </GoldButton>
              </form>

              <p className="text-center mt-4 text-sm">
                {mode === "login"
                  ? t("auth.noAccount")
                  : t("auth.haveAccount")}
                <button
                  onClick={() =>
                    setMode(mode === "login" ? "register" : "login")
                  }
                  className="ml-1 text-gold font-semibold"
                >
                  {mode === "login"
                    ? t("auth.signup")
                    : t("auth.signin")}
                </button>
              </p>
            </motion.div>
          )}

          {/* ROLE SELECT */}
          {mode === "role-select" && (
            <motion.div key="role" className="max-w-sm mx-auto">
              <h1 className="text-2xl font-bold text-center mb-6">
                {t("auth.role.title")}
              </h1>

              <div className="space-y-4">
                <RoleCard
                  icon={Sprout}
                  title={t("auth.role.farmer")}
                  description={t("auth.role.farmer.desc")}
                  selected={selectedRole === "farmer"}
                  onClick={() => setSelectedRole("farmer")}
                />
                <RoleCard
                  icon={Warehouse}
                  title={t("auth.role.warehouse")}
                  description={t("auth.role.warehouse.desc")}
                  selected={selectedRole === "warehouse_owner"}
                  onClick={() => setSelectedRole("warehouse_owner")}
                />
              </div>

              <GoldButton className="w-full mt-6" onClick={handleRoleSelect}>
                {t("auth.start")}
              </GoldButton>
            </motion.div>
          )}

          {/* FARMER FORM */}
          {mode === "farmer-form" && (
            <motion.div key="farmer" className="max-w-sm mx-auto space-y-4">
              <h1 className="text-2xl font-bold text-center">
                {t("farmer.form.title")}
              </h1>

              <Input
  placeholder={t("auth.location")}
  value={location}
  onChange={(e) => setLocation(e.target.value)}
/>

<button
  type="button"
  className="text-sm text-gold"
  onClick={() =>
    autoDetectLocation(setLocation, setDetectingFarmerLocation)
  }
>
  {detectingFarmerLocation
    ? "Detecting location..."
    : "Auto detect location"}
</button>


              <Input
                type="number"
                placeholder={t("farmer.acres")}
                value={acres}
                onChange={(e) => setAcres(e.target.value)}
              />

              <select
                value={mainCrop}
                onChange={(e) => setMainCrop(e.target.value)}
                className="w-full rounded-xl border px-4 py-3 bg-background"
              >
                <option value="">{t("farmer.mainCrop")}</option>
                {[
                  "rice",
                  "wheat",
                  "maize",
                  "cotton",
                  "groundnut",
                  "sugarcane",
                ].map((crop) => (
                  <option key={crop} value={crop}>
                    {t(`crops.${crop}`)}
                  </option>
                ))}
              </select>

              <GoldButton
                className="w-full"
                onClick={() =>
                  submitRegistration({ location, acres, mainCrop })
                }
              >
                {t("auth.finish")}
              </GoldButton>
            </motion.div>
          )}

          {/* WAREHOUSE FORM */}
{mode === "warehouse-form" && (
  <motion.div
    key="warehouse"
    className="max-w-sm mx-auto space-y-4"
  >
    <h1 className="text-2xl font-bold text-center">
      {t("warehouse.form.title")}
    </h1>

    {/* Warehouse Name */}
    <Input
      placeholder={t("warehouse.name")}
      value={warehouseName}
      onChange={(e) => setWarehouseName(e.target.value)}
    />

    {/* Location (Auto detect) */}
    <div className="space-y-1">
      <Input
        placeholder={t("common.location")}
        value={warehouseLocation}
        onChange={(e) => setWarehouseLocation(e.target.value)}
      />
      <button
        type="button"
        className="text-sm text-gold"
        onClick={() => {
          if (!navigator.geolocation) return;

          navigator.geolocation.getCurrentPosition(async (pos) => {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`
            );
            const data = await res.json();
            setWarehouseLocation(
              `${data.address?.city || data.address?.town || ""}, ${data.address?.state || ""}`.trim()
            );
          });
        }}
      >
        Detect location automatically
      </button>
    </div>

    {/* Capacity */}
    <Input
      type="number"
      placeholder={t("warehouse.capacity")}
      value={capacity}
      onChange={(e) => setCapacity(e.target.value)}
    />

    {/* Facilities Dropdown */}
    <div className="space-y-2">
  <p className="text-sm font-medium">
    {t("warehouse.facilities")}
  </p>

  {[
    "CCTV",
    "Cold Storage",
    "Climate Control",
    "Insurance",
    "Weighbridge",
    "Loading Dock",
  ].map((facility) => (
    <label
      key={facility}
      className="flex items-center gap-2 text-sm"
    >
      <input
        type="checkbox"
        checked={facilities.includes(facility)}
        onChange={(e) => {
          if (e.target.checked) {
            setFacilities([...facilities, facility]);
          } else {
            setFacilities(
              facilities.filter((f) => f !== facility)
            );
          }
        }}
        className="accent-gold"
      />
      {facility}
    </label>
  ))}
</div>


    {/* Submit */}
    <GoldButton
      className="w-full"
      onClick={() =>
        submitRegistration({
          warehouseName,
          location: warehouseLocation,
          capacity,
          facilities,
        })
      }
    >
      {t("auth.finish")}
    </GoldButton>
  </motion.div>
)}


        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function RoleCard({ icon: Icon, title, description, selected, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-5 rounded-2xl border-2 text-left transition-all",
        selected ? "border-gold bg-gold/10" : "border-border/50 bg-muted/30"
      )}
    >
      <div className="flex gap-4">
        <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
          <Icon />
        </div>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </button>
  );
}

function LoginRoleButton({ icon: Icon, label, active, onClick }: any) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={cn(
        "flex-1 rounded-xl px-4 py-3 border flex items-center gap-2 justify-center",
        active
          ? "border-gold bg-gold/20"
          : "border-border/60 bg-muted/30"
      )}
    >
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center",
          active ? "bg-gold text-white" : "bg-muted"
        )}
      >
        <Icon className="w-4 h-4" />
      </div>
      {label}
    </motion.button>
  );
}