"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, ShoppingBag, FileText, Users, Flag,
  Globe, ChevronLeft, Menu,
} from "lucide-react";
import { useState } from "react";

const menuItems = [
  { href: "/admin", label: "대시보드", icon: LayoutDashboard },
  { href: "/admin/trades", label: "중고거래 관리", icon: ShoppingBag },
  { href: "/admin/posts", label: "커뮤니티 관리", icon: FileText },
  { href: "/admin/users", label: "사용자 관리", icon: Users },
  { href: "/admin/reports", label: "신고 관리", icon: Flag },
  { href: "/admin/i18n", label: "다국어 관리", icon: Globe },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg border border-gray-200 shadow"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-[260px] bg-white border-r border-gray-200 flex flex-col">
            <SidebarContent pathname={pathname} collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex flex-col border-r border-gray-200 bg-white transition-all ${collapsed ? "w-[68px]" : "w-[240px]"}`}>
        <SidebarContent pathname={pathname} collapsed={collapsed} />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-3 border-t border-gray-200 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 mx-auto transition-transform ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </aside>
    </>
  );
}

function SidebarContent({
  pathname,
  collapsed,
  onNavigate,
}: {
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className={`p-4 border-b border-gray-200 ${collapsed ? "text-center" : ""}`}>
        <Link href="/" className="text-primary font-bold text-[20px]" onClick={onNavigate}>
          {collapsed ? "다" : "다낭 Admin"}
        </Link>
      </div>
      <nav className="flex-1 py-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-body transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              } ${collapsed ? "justify-center px-2" : ""}`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
