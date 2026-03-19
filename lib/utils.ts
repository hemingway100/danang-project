import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
}

export function formatTimeAgo(dateStr: string, lang: "ko" | "vi" | "en" = "ko"): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHour = Math.floor(diffMs / 3600000);
  const diffDay = Math.floor(diffMs / 86400000);

  const labels = {
    ko: { now: "방금 전", min: "분 전", hour: "시간 전", day: "일 전" },
    vi: { now: "Vừa xong", min: "phút trước", hour: "giờ trước", day: "ngày trước" },
    en: { now: "Just now", min: "min ago", hour: "hr ago", day: "d ago" },
  };

  const l = labels[lang];
  if (diffMin < 1) return l.now;
  if (diffMin < 60) return `${diffMin}${l.min}`;
  if (diffHour < 24) return `${diffHour}${l.hour}`;
  return `${diffDay}${l.day}`;
}

export function getInitials(name: string): string {
  return name.slice(0, 2).toUpperCase();
}
