"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import Header from "@/components/common/Header";
import BottomTab from "@/components/common/BottomTab";
import TradeCard from "@/components/trade/TradeCard";
import { useAuthStore } from "@/lib/store/authStore";
import { useTradeStore } from "@/lib/store/tradeStore";
import { t } from "@/lib/i18n";
import { formatPrice, formatTimeAgo, getInitials } from "@/lib/utils";
import {
  Heart, Eye, MapPin, ChevronLeft, ChevronRight, MessageCircle,
  Smartphone, MoreHorizontal, Flag, Share2, Calendar, Tag,
} from "lucide-react";
import tradesData from "@/lib/mock-data/trades.json";
import usersData from "@/lib/mock-data/users.json";
import categoriesData from "@/lib/mock-data/categories.json";

export default function TradeDetailPage() {
  const params = useParams();
  const { language } = useAuthStore();
  const { likedItems, toggleLike } = useTradeStore();

  const item = tradesData.find((i) => i.id === params.id);
  const seller = item ? usersData.find((u) => u.id === item.sellerId) : null;

  const [currentImage, setCurrentImage] = useState(0);
  const [descExpanded, setDescExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  if (!item) {
    return (
      <div className="min-h-screen bg-neutral">
        <Header />
        <main className="max-w-[1200px] mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">😢</div>
          <p className="text-heading text-dark">{t(language, "common.no_results")}</p>
        </main>
        <BottomTab />
      </div>
    );
  }

  const isLiked = likedItems.includes(item.id);
  const categoryIcon = categoriesData.find((c) => c.name.ko === item.category)?.icon || "📦";
  const images = item.images.length > 0 ? item.images : [null];

  const relatedItems = tradesData
    .filter((i) => i.category === item.category && i.id !== item.id)
    .slice(0, 4);

  const statusColor = {
    "판매중": "bg-success text-white",
    "예약중": "bg-primary text-white",
    "거래완료": "bg-gray-400 text-white",
  }[item.status] || "bg-gray-200";

  const statusLabel = {
    "판매중": t(language, "trade.status_selling"),
    "예약중": t(language, "trade.status_reserved"),
    "거래완료": t(language, "trade.status_sold"),
  }[item.status] || item.status;

  const conditionLabel = {
    "새상품": t(language, "trade.condition_new"),
    "거의새것": t(language, "trade.condition_like_new"),
    "상태좋음": t(language, "trade.condition_good"),
    "사용감있음": t(language, "trade.condition_used"),
  }[item.condition] || item.condition;

  return (
    <div className="min-h-screen bg-neutral">
      <Header />

      <main className="max-w-[1200px] mx-auto pb-24 md:pb-8">
        <div className="md:flex md:gap-8 md:p-4">
          {/* Image Slider */}
          <div className="md:flex-1 md:max-w-[560px]">
            <div className="relative aspect-square bg-gray-100 md:rounded-card md:overflow-hidden">
              <div className="w-full h-full flex items-center justify-center text-7xl bg-gradient-to-br from-gray-200 to-gray-100">
                {categoryIcon}
              </div>
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImage(Math.max(0, currentImage - 1))}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center shadow"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentImage(Math.min(images.length - 1, currentImage + 1))}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center shadow"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
              {/* Dot indicators */}
              {images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_, i) => (
                    <div key={i} className={`w-2 h-2 rounded-full ${i === currentImage ? "bg-primary" : "bg-white/60"}`} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1 px-4 md:px-0 py-4">
            {/* Title & Status */}
            <div className="flex items-start justify-between gap-2">
              <h1 className="text-heading md:text-display text-dark">{item.title}</h1>
              <span className={`shrink-0 text-badge px-2.5 py-1 rounded-full ${statusColor}`}>{statusLabel}</span>
            </div>

            {/* Price */}
            <p className="text-[28px] font-bold text-primary mt-3">
              {item.priceNegotiable ? t(language, "trade.price_negotiable") : formatPrice(item.price)}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mt-3 text-caption text-gray-400">
              <span className="flex items-center gap-1"><Tag className="w-3.5 h-3.5" />{item.category}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{item.region}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{formatTimeAgo(item.createdAt, language)}</span>
            </div>
            <div className="flex items-center gap-4 mt-2 text-caption text-gray-400">
              <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{item.views}</span>
              <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{item.likes}</span>
            </div>

            {/* Condition Badge */}
            <div className="mt-3">
              <span className="text-badge bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{conditionLabel}</span>
            </div>

            {/* Seller Info Card */}
            {seller && (
              <div className="mt-5 p-4 bg-white rounded-card border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white text-badge font-medium">
                    {getInitials(seller.nickname)}
                  </div>
                  <div>
                    <p className="text-body font-medium text-dark">{seller.nickname}</p>
                    <p className="text-caption text-gray-400">
                      {language === "ko" ? "가입 " : language === "vi" ? "Tham gia " : "Joined "}
                      {formatTimeAgo(seller.joinedAt, language)}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/trade?seller=${seller.id}`}
                  className="block mt-3 text-caption text-secondary hover:underline"
                >
                  {language === "ko" ? "판매자 다른 물건 보기 →" : language === "vi" ? "Xem sản phẩm khác →" : "View other items →"}
                </Link>
              </div>
            )}

            {/* Description */}
            <div className="mt-5">
              <div className={`text-body text-gray-600 whitespace-pre-line ${!descExpanded ? "line-clamp-3" : ""}`}>
                {item.description}
              </div>
              {item.description.length > 100 && (
                <button
                  onClick={() => setDescExpanded(!descExpanded)}
                  className="mt-1 text-caption text-primary hover:underline"
                >
                  {descExpanded
                    ? (language === "ko" ? "접기" : "Less")
                    : (language === "ko" ? "더보기" : "More")}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Related Items */}
        {relatedItems.length > 0 && (
          <section className="px-4 py-6 mt-4">
            <h2 className="text-heading text-dark mb-4">
              {language === "ko" ? "관련 상품" : language === "vi" ? "Sản phẩm liên quan" : "Related Items"}
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {relatedItems.map((ri) => (
                <div key={ri.id} className="min-w-[200px] max-w-[200px]">
                  <TradeCard {...ri} view="grid" />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Sticky Bottom Contact Bar */}
      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-40">
        <div className="max-w-[1200px] mx-auto flex items-center gap-3">
          <button
            onClick={() => toggleLike(item.id)}
            className={`p-3 rounded-lg border transition-colors ${
              isLiked ? "border-primary text-primary bg-primary/5" : "border-gray-200 text-gray-400 hover:border-primary"
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-primary" : ""}`} />
          </button>

          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-3 rounded-lg border border-gray-200 text-gray-400 hover:border-gray-400 transition-colors"
            >
              <MoreHorizontal className="w-5 h-5" />
            </button>
            {menuOpen && (
              <div className="absolute bottom-full mb-2 right-0 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[140px]">
                <button className="w-full flex items-center gap-2 px-4 py-2 text-caption hover:bg-gray-100">
                  <Share2 className="w-4 h-4" />{language === "ko" ? "공유하기" : "Share"}
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-caption text-danger hover:bg-gray-100">
                  <Flag className="w-4 h-4" />{t(language, "common.report")}
                </button>
              </div>
            )}
          </div>

          <a
            href={`https://zalo.me/${item.zaloId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#0068FF] text-white rounded-lg font-medium hover:bg-[#0055DD] transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            {t(language, "trade.contact_zalo")}
          </a>

          <a
            href={`https://${item.messengerUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#00B2FF] text-white rounded-lg font-medium hover:bg-[#0099DD] transition-colors"
          >
            <Smartphone className="w-5 h-5" />
            {t(language, "trade.contact_messenger")}
          </a>
        </div>
      </div>

      <BottomTab />
    </div>
  );
}
