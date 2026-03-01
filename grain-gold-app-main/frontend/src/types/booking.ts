export interface Booking {
  id: string;
  farmerName: string;
  crop: string;
  quantity: number; // quintals
  status: "pending" | "approved" | "rejected";
  date: string;
}
