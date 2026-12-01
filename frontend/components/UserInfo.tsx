"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { notify } from "@/lib/toast-utils";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserInformation() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const route = useRouter();

  useEffect(() => {
    const getUser = async () => {
      if (!params.id) return;

      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/go/user/${params.id}`);
        notify.success("✅ User Fetched");
        setUser(res.data);
      } catch (error) {
        notify.error("⚠️ Something went wrong");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  const handleButton = async () => {
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/go/delete/user/${params.id}`);
      notify.success("✅ User Deleted");
      route.push("/");
    } catch (error) {
      console.error(error);
      notify.error("⚠️ Something went wrong");
    }
  };

  return (
    <main className="flex min-h-[80vh] items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        {loading ? (
          <p className="text-center text-muted-foreground">Loading user details...</p>
        ) : !user ? (
          <p className="text-center text-muted-foreground">Data user tidak ditemukan.</p>
        ) : (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">User Profile</h2>
              <p className="text-sm text-muted-foreground">Detailed information for user ID: {user.id}</p>
            </div>

            <div className="rounded-lg border p-4 space-y-2 bg-muted/30">
              <div>
                <span className="text-xs font-medium text-muted-foreground uppercase">Username</span>

                <h3 className="text-lg font-medium text-foreground">{user.name}</h3>
              </div>
              <div>
                <span className="text-xs font-medium text-muted-foreground uppercase">Email Address</span>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <Button onClick={handleButton}>Delete User</Button>
          </div>
        )}
      </div>
    </main>
  );
}
