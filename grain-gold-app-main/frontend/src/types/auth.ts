export type UserRole = 'farmer' | 'warehouse_owner';

export interface User {
  id: string;
  name: string;
  email: string;
  role: "farmer" | "warehouse_owner";
  phone?: string;
  location?: string;
  acres?: number;
  crops?: string[];
  joinedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
