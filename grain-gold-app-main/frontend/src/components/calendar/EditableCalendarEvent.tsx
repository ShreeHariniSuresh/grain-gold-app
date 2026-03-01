import React from "react";
import { motion } from "framer-motion";
import { Calendar, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EditableCalendarEventProps {
  title: string;
  date: string;
  type: "sowing" | "irrigation" | "fertilizer" | "harvest";
  onDateChange: (date: string) => void;
  onDelete?: () => void;
}

export default function EditableCalendarEvent({
  title,
  date,
  type,
  onDateChange,
  onDelete,
}: EditableCalendarEventProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-xl bg-card border flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center text-white",
            type === "sowing" && "bg-green-600",
            type === "irrigation" && "bg-blue-500",
            type === "fertilizer" && "bg-yellow-500",
            type === "harvest" && "bg-orange-500"
          )}
        >
          <Calendar className="w-5 h-5" />
        </div>

        <div>
          <p className="font-semibold">{title}</p>
          <p className="text-xs text-muted-foreground capitalize">{type}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
            type="date" 
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            className="border rounded-xl px-3 py-1 text-sm"
          />
        {onDelete && (
            <button onClick={onDelete} className="text-red-500">
                <Trash2 className="w-4 h-4" />
            </button>
        )}
         </div>
    </motion.div>
    );
    return (
        <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 rounded-xl bg-card border flex items-center justify-between gap-3"
        >   
        <div className="flex items-center gap-3">
            <div
            className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-white",
                type === "sowing" && "bg-green-600",
                type === "irrigation" && "bg-blue-500",
                type === "fertilizer" && "bg-yellow-500",
                type === "harvest" && "bg-orange-500"
            )}
            >
            <Calendar className="w-5 h-5" />
            </div>          
            <div>
            <p className="font-semibold">{title}</p>
            <p className="text-xs text-muted-foreground capitalize">{type}</p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <input
            type="date"
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            className="border rounded-xl px-3 py-1 text-sm"
            />
            {onDelete && (
            <button onClick={onDelete} className="text-red-500">
                <Trash2 className="w-4 h-4" />
            </button>   
            )}
        </div>
        </motion.div>
)}
