import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { UserRole } from "@/types/auth";

/* ---------------- TYPES ---------------- */

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;

  // Farmer
  location?: string;
  acres?: string;
  mainCrop?: string;

  // Warehouse
  warehouseName?: string;
  capacity?: number;        // total capacity
  usedCapacity?: number;    // ✅ editable / updated
  facilities?: string[];
}

interface AuthContextType {
  user: User | null;

  // ✅ ADD THIS
  setUser: React.Dispatch<React.SetStateAction<User | null>>;

  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (
    email: string,
    password: string,
    name: string,
    role: UserRole,
    data?: any
  ) => Promise<void>;
  logout: () => void;
}

/* ---------------- CONTEXT ---------------- */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/* ---------------- PROVIDER ---------------- */

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  /* Load user from localStorage */
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  /* ---------------- LOGIN ---------------- */

  const login = async (
    email: string,
    password: string,
    role: UserRole
  ) => {
    setIsLoading(true);

    try {
      const storedUser = localStorage.getItem("user");
      if (!storedUser) throw new Error("No user found");

      const parsedUser: User = JSON.parse(storedUser);

      if (parsedUser.email !== email || parsedUser.role !== role) {
        throw new Error("Invalid credentials");
      }

      setUser(parsedUser);
    } finally {
      setIsLoading(false);
    }
  };

  /* ---------------- REGISTER ---------------- */

  const register = async (
    email: string,
    password: string,
    name: string,
    role: UserRole,
    data: any = {}
  ) => {
    setIsLoading(true);

    try {
      const newUser: User = {
        id: crypto.randomUUID(),
        name,
        email,
        role,

        // Farmer
        location: data.location,
        acres: data.acres,
        mainCrop: data.mainCrop,

        // Warehouse
        warehouseName: data.warehouseName,
        capacity: Number(data.capacity) || 0,
        usedCapacity: 0,
        facilities: data.facilities || [],
      };

      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
    } finally {
      setIsLoading(false);
    }
  };

  /* ---------------- LOGOUT ---------------- */

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  /* ---------------- CONTEXT VALUE ---------------- */

  const value: AuthContextType = {
    user,
    setUser,          // ✅ EXPOSE IT HERE
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/* ---------------- HOOK ---------------- */

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
