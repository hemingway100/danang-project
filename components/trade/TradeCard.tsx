"use client";

import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import { formatPrice, formatTimeAgo } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import categoriesData from "@/lib/mock-data/categories.json";

interface TradeCardProps {
  id: string;
  title: string;
  price: number;
  priceNegotiable: boolean;
  category: string;
  status: string;
  region: string;
  images: string[];
  likes: number;
  createdAt: string;
  view?: "grid" | "list";
}

export default function TradeCard({
  id, title, price, priceNegotiable, category, status,
  region, images: _images, likes, createdAt, view = "grid",
}: TradeCardProps) {
  const { language } = useAuthStore();
  const categoryIcon = categoriesData.find((c) => c.name.ko === category)?.icon || "📦";

  const statusLabel = {
    "판매중": t(language, "trade.status_selling"),
    "예약중": t(language, "trade.status_reserved"),
    "거래완료": t(language, "trade.status_sold"),
  }[status] || status;

  if (view === "list") {
    return (
      <Link
        href={`/trade/${id}`}
        className="flex gap-3 p-3 bg-white rounded-card border border-gray-200 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all"
      >
        <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-gray-100">
          <div className="w-full h-full flex items-center justify-center text-2xl bg-gradient-to-br from-gray-200 to-gray-100">
            {categoryIcon}
          </div>
          {status === "거래완료" && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white text-badge font-medium">{statusLabel}</span>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-body font-medium text-dark truncate">{title}</h3>
            {status === "예약중" && (
              <span className="shrink-0 bg-primary text-white text-badge px-2 py-0.5 rounded-full">{statusLabel}</span>
            )}
          </div>
          <p className="text-sub font-bold text-primary mt-0.5">
            {priceNegotiable ? t(language, "trade.price_negotiable") : formatPrice(price)}
          </p>
          <div className="flex items-center gap-2 mt-1 text-caption text-gray-400">
            <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" />{region}</span>
            <span>·</span>
            <span>{formatTimeAgo(createdAt, language)}</span>
            <span>·</span>
            <span className="flex items-center gap-0.5"><Heart className="w-3 h-3" />{likes}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/trade/${id}`}
      className="group bg-white rounded-card border border-gray-200 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all"
    >
      <div className="relative aspect-square bg-gray-100">
        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-100 flex items-center justify-center text-4xl">
          {categoryIcon}
        </div>
        {status === "거래완료" && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-medium text-sub bg-black/60 px-3 py-1 rounded-full">{statusLabel}</span>
          </div>
        )}
        {status === "예약중" && (
          <div className="absolute top-2 left-2">
            <span className="bg-primary text-white text-badge px-2 py-0.5 rounded-full">{statusLabel}</span>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-body font-medium text-dark truncate">{title}</h3>
        <p className="text-sub font-bold text-primary mt-1">
          {priceNegotiable ? t(language, "trade.price_negotiable") : formatPrice(price)}
        </p>
        <div className="flex items-center gap-2 mt-2 text-caption text-gray-400">
          <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" />{region}</span>
          <span>·</span>
          <span>{formatTimeAgo(createdAt, language)}</span>
        </div>
        <div className="flex items-center gap-1 mt-1.5 text-caption text-gray-400">
          <Heart className="w-3 h-3" /><span>{likes}</span>
        </div>
      </div>
    </Link>
  );
}
