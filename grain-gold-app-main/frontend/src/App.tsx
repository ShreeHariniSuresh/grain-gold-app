import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./i18n";

// Pages
import SplashScreen from "./pages/SplashScreen";
import AuthScreen from "./pages/AuthScreen";
import FarmerDashboard from "./pages/FarmerDashboard";
import WarehouseDashboard from "./pages/WarehouseDashboard";
import PestDetection from "./pages/PestDetection";
import CropRecommendation from "./pages/CropRecommendation";
import ChatScreen from "./pages/ChatScreen";
import CommunityScreen from "./pages/CommunityScreen";
import WarehouseBooking from "./pages/WarehouseBooking";
import ProfileScreen from "./pages/ProfileScreen";
import NotFound from "./pages/NotFound";

import CropCalendarPage from "@/pages/CropCalendarPage";
import WarehouseBookings from "@/pages/ManagingBookings.tsx";
import WarehouseInventory from "@/pages/WarehouseInventory";
import WarehouseMonitoring from "@/pages/WarehouseMonitoring";
import WarehouseAnalytics from "@/pages/WarehouseAnalytics";
import Settings from "@/pages/Settings";
// other imports...



const queryClient = new QueryClient();

/* -------------------- */
/* Protected Route */
/* -------------------- */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
}

/* -------------------- */
/* Dashboard Router */
/* -------------------- */
function Dashboard() {
  const { user } = useAuth();

  if (user?.role === "warehouse_owner") {
    return <WarehouseDashboard />;
  }

  return <FarmerDashboard />;
}

/* -------------------- */
/* App Routes */
/* -------------------- */
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/auth" element={<AuthScreen />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/calendar"
        element={
          <ProtectedRoute>
            <CropCalendarPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/pest-detection"
        element={
          <ProtectedRoute>
            <PestDetection />
          </ProtectedRoute>
        }
      />

      <Route
        path="/crop-recommendation"
        element={
          <ProtectedRoute>
            <CropRecommendation />
          </ProtectedRoute>
        }
      />

      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <ChatScreen />
          </ProtectedRoute>
        }
      />

      <Route
        path="/community"
        element={
          <ProtectedRoute>
            <CommunityScreen />
          </ProtectedRoute>
        }
      />

      <Route
        path="/warehouse-booking"
        element={
          <ProtectedRoute>
            <WarehouseBooking />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfileScreen />
          </ProtectedRoute>
        }
      />
      <Route
  path="/bookings"
  element={
    <ProtectedRoute>
      <WarehouseBookings />
    </ProtectedRoute>
  }
/>

<Route
  path="/inventory"
  element={
    <ProtectedRoute>
      <WarehouseInventory />
    </ProtectedRoute>
  }
/>

<Route
  path="/monitoring"
  element={
    <ProtectedRoute>
      <WarehouseMonitoring />
    </ProtectedRoute>
  }
/>

<Route
  path="/analytics"
  element={
    <ProtectedRoute>
      <WarehouseAnalytics />
    </ProtectedRoute>
  }
/>

<Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}



/* -------------------- */
/* App Root */
/* -------------------- */
export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <AppRoutes />
              </BrowserRouter>
            </TooltipProvider>
          </AuthProvider>
        </QueryClientProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}