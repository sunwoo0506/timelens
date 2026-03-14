"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/cn";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🔮</span>
          <span className="font-[var(--font-display)] text-xl font-bold bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent">
            TimeLens
          </span>
        </Link>
        <nav className="flex gap-6 text-sm">
          <Link
            href="/"
            className={cn(
              "transition-colors hover:text-purple-400",
              pathname === "/" ? "text-purple-400" : "text-gray-400"
            )}
          >
            홈
          </Link>
          <Link
            href="/create"
            className={cn(
              "transition-colors hover:text-purple-400",
              pathname === "/create" ? "text-purple-400" : "text-gray-400"
            )}
          >
            만들기
          </Link>
        </nav>
      </div>
    </header>
  );
}
