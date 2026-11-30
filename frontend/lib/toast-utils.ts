import { toast } from "@/components/ui/toast";
import { error } from "console";
import { title } from "process";

export const notify = {
  success: (title: string, description?: string) => {
    toast.add({
      title,
      description,
      type: "✅ User Fetch Success",
    });
  },

  error: (title: string, description?: string) => {
    toast.add({
      title,
      description,
      type: "⚠️ Something went wrong",
    });
  },
};
