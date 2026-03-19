"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, MessageSquare, User, Plus, X } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";

export default function BottomTab() {
  const pathname = usePathname();
  const { language } = useAuthStore();
  const [fabOpen, setFabOpen] = useState(false);

  const tabs = [
    { href: "/", icon: Home, label: t(language, "nav.home") },
    { href: "/trade", icon: ShoppingBag, label: t(language, "nav.trade") },
    { href: "#fab", icon: Plus, label: "", isFab: true },
    { href: "/community", icon: MessageSquare, label: t(language, "nav.community") },
    { href: "/my", icon: User, label: t(language, "nav.mypage") },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* FAB Overlay */}
      {fabOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-40"
          onClick={() => setFabOpen(false)}
        >
          <div className="absolute bottom-[80px] left-1/2 -translate-x-1/2 flex flex-col gap-3 items-center">
            <Link
              href="/trade/new"
              className="bg-white px-6 py-3 rounded-full shadow-lg text-body font-medium hover:bg-gray-100 transition-colors"
              onClick={() => setFabOpen(false)}
            >
              {t(language, "common.write_trade")}
            </Link>
            <Link
              href="/community/new"
              className="bg-white px-6 py-3 rounded-full shadow-lg text-body font-medium hover:bg-gray-100 transition-colors"
              onClick={() => setFabOpen(false)}
            >
              {t(language, "common.write_community")}
            </Link>
          </div>
        </div>
      )}

      {/* Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-around h-16">
          {tabs.map((tab) => {
            if (tab.isFab) {
              return (
                <button
                  key="fab"
                  onClick={() => setFabOpen(!fabOpen)}
                  className="relative -mt-6 w-[52px] h-[52px] bg-primary rounded-full flex items-center justify-center shadow-lg hover:bg-primary-hover transition-colors"
                >
                  {fabOpen ? (
                    <X className="w-6 h-6 text-white" />
                  ) : (
                    <Plus className="w-6 h-6 text-white" />
                  )}
                </button>
              );
            }

            const active = isActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex flex-col items-center gap-0.5 px-3 py-2"
              >
                <tab.icon
                  className={`w-5 h-5 ${active ? "text-primary" : "text-gray-400"}`}
                />
                <span
                  className={`text-[11px] ${active ? "text-primary font-medium" : "text-gray-400"}`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
