"use client";

import { X } from "lucide-react";
import { useTradeStore } from "@/lib/store/tradeStore";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import categoriesData from "@/lib/mock-data/categories.json";

const regions = ["미케해변", "한강변", "다낭 시내", "호이안", "다낭 외곽"];
const statuses = ["all", "판매중", "예약중", "거래완료"] as const;
const dateRanges = ["today", "3days", "1week", "all"] as const;

interface TradeFilterProps {
  onClose?: () => void;
  isMobile?: boolean;
}

export default function TradeFilter({ onClose, isMobile }: TradeFilterProps) {
  const { filters, setFilter, resetFilter } = useTradeStore();
  const { language } = useAuthStore();

  const dateLabels: Record<string, string> = {
    today: language === "ko" ? "오늘" : language === "vi" ? "Hôm nay" : "Today",
    "3days": language === "ko" ? "3일 이내" : language === "vi" ? "3 ngày" : "3 days",
    "1week": language === "ko" ? "1주일 이내" : language === "vi" ? "1 tuần" : "1 week",
    all: language === "ko" ? "전체" : language === "vi" ? "Tất cả" : "All",
  };

  const toggleCategory = (cat: string) => {
    const current = filters.category;
    setFilter({
      category: current.includes(cat)
        ? current.filter((c) => c !== cat)
        : [...current, cat],
    });
  };

  const toggleRegion = (reg: string) => {
    const current = filters.region;
    setFilter({
      region: current.includes(reg)
        ? current.filter((r) => r !== reg)
        : [...current, reg],
    });
  };

  return (
    <div className={`bg-white ${isMobile ? "p-4" : "p-4 rounded-card border border-gray-200 shadow-card"}`}>
      {isMobile && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-heading text-dark">{t(language, "trade.filter_title")}</h3>
          <button onClick={onClose} className="p-1"><X className="w-5 h-5 text-gray-400" /></button>
        </div>
      )}

      {/* Category */}
      <div className="mb-5">
        <h4 className="text-sub font-medium text-dark mb-2">{t(language, "trade.filter_category")}</h4>
        <div className="flex flex-wrap gap-2">
          {categoriesData.map((cat) => (
            <button
              key={cat.id}
              onClick={() => toggleCategory(cat.name.ko)}
              className={`px-3 py-1.5 text-caption rounded-full border transition-colors ${
                filters.category.includes(cat.name.ko)
                  ? "bg-primary text-white border-primary"
                  : "border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
              }`}
            >
              {cat.icon} {cat.name[language as keyof typeof cat.name] || cat.name.ko}
            </button>
          ))}
        </div>
      </div>

      {/* Region */}
      <div className="mb-5">
        <h4 className="text-sub font-medium text-dark mb-2">{t(language, "trade.filter_region")}</h4>
        <div className="flex flex-wrap gap-2">
          {regions.map((reg) => (
            <button
              key={reg}
              onClick={() => toggleRegion(reg)}
              className={`px-3 py-1.5 text-caption rounded-full border transition-colors ${
                filters.region.includes(reg)
                  ? "bg-secondary text-white border-secondary"
                  : "border-gray-200 text-gray-600 hover:border-secondary hover:text-secondary"
              }`}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-5">
        <h4 className="text-sub font-medium text-dark mb-2">{t(language, "trade.filter_price")}</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="0"
            value={filters.priceMin || ""}
            onChange={(e) => setFilter({ priceMin: Number(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-caption focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <span className="text-gray-400">~</span>
          <input
            type="number"
            placeholder="100,000,000"
            value={filters.priceMax < 100000000 ? filters.priceMax : ""}
            onChange={(e) => setFilter({ priceMax: Number(e.target.value) || 100000000 })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-caption focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>
        <p className="text-caption text-gray-400 mt-1">VND</p>
      </div>

      {/* Status */}
      <div className="mb-5">
        <h4 className="text-sub font-medium text-dark mb-2">{t(language, "trade.filter_status")}</h4>
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => {
            const label = s === "all"
              ? (language === "ko" ? "전체" : language === "vi" ? "Tất cả" : "All")
              : t(language, `trade.status_${s === "판매중" ? "selling" : s === "예약중" ? "reserved" : "sold"}`);
            return (
              <button
                key={s}
                onClick={() => setFilter({ status: s })}
                className={`px-3 py-1.5 text-caption rounded-full border transition-colors ${
                  filters.status === s
                    ? "bg-primary text-white border-primary"
                    : "border-gray-200 text-gray-600 hover:border-primary"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Date Range */}
      <div className="mb-5">
        <h4 className="text-sub font-medium text-dark mb-2">{t(language, "trade.filter_date")}</h4>
        <div className="flex flex-wrap gap-2">
          {dateRanges.map((d) => (
            <button
              key={d}
              onClick={() => setFilter({ dateRange: d })}
              className={`px-3 py-1.5 text-caption rounded-full border transition-colors ${
                filters.dateRange === d
                  ? "bg-primary text-white border-primary"
                  : "border-gray-200 text-gray-600 hover:border-primary"
              }`}
            >
              {dateLabels[d]}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => { resetFilter(); }}
          className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-body hover:bg-gray-100 transition-colors"
        >
          {t(language, "trade.filter_reset")}
        </button>
        {isMobile && (
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg text-body hover:bg-primary-hover transition-colors"
          >
            {t(language, "trade.filter_apply")}
          </button>
        )}
      </div>
    </div>
  );
}
