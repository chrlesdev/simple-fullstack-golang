"use client";

import Link from "next/link";
import { Users, Plus } from "lucide-react";

export default function NavbarUi() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Users className="h-4 w-4" />
          </div>
          <span>Go + Next App</span>
        </Link>

        {/* Navigation Links & Action */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-foreground/80 transition-colors hover:text-foreground">
            Dashboard
          </Link>

          <Link href="/CreateUser" className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
            <Plus className="h-4 w-4" />
            Add User
          </Link>
        </nav>
      </div>
    </header>
  );
}
