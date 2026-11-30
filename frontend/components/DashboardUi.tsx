"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { notify } from "@/lib/toast-utils";
import Link from "next/link";

interface users {
  id: number;
  name: string;
  email: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<users[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const respond = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/go/users`);

        setUser(respond.data);
        notify.success("✅ User Fetched");
      } catch (error) {
        console.error(error);
        notify.error("⚠️ Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <main className="container mx-auto max-w-2xl px-4 py-8">
      <div className="space-y-4">
        {loading ? (
          <p className="text-center text-muted-foreground">Loading users...</p>
        ) : user.length === 0 ? (
          <p className="text-center text-muted-foreground">Tidak ada data user.</p>
        ) : (
          <div className="rounded-xl border divide-y bg-card shadow-sm">
            {user.map((user) => (
              <div key={user.id} className="transition-colors hover:bg-muted/50 first:rounded-t-xl last:rounded-b-xl">
                <Link href="/userInfo" className="block p-4">
                  <h3 className="font-semibold text-foreground">{user.name}</h3>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
