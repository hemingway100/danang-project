"use client";

import { useState, useMemo } from "react";
import Header from "@/components/common/Header";
import BottomTab from "@/components/common/BottomTab";
import Footer from "@/components/common/Footer";
import TradeCard from "@/components/trade/TradeCard";
import TradeFilter from "@/components/trade/TradeFilter";
import { useTradeStore } from "@/lib/store/tradeStore";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import { LayoutGrid, List, SlidersHorizontal, ChevronDown } from "lucide-react";
import tradesData from "@/lib/mock-data/trades.json";

export default function TradePage() {
  const { filters, setFilter } = useTradeStore();
  const { language } = useAuthStore();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const sortLabels: Record<string, string> = {
    latest: t(language, "trade.sort_latest"),
    price_asc: t(language, "trade.sort_price_asc"),
    price_desc: t(language, "trade.sort_price_desc"),
    popular: t(language, "trade.sort_popular"),
  };

  const filteredItems = useMemo(() => {
    let items = [...tradesData];

    if (filters.category.length > 0) {
      items = items.filter((item) => filters.category.includes(item.category));
    }
    if (filters.region.length > 0) {
      items = items.filter((item) => filters.region.includes(item.region));
    }
    if (filters.status !== "all") {
      items = items.filter((item) => item.status === filters.status);
    }
    items = items.filter(
      (item) => item.price >= filters.priceMin && item.price <= filters.priceMax
    );

    if (filters.dateRange !== "all") {
      const now = new Date();
      const cutoff = {
        today: 1,
        "3days": 3,
        "1week": 7,
      }[filters.dateRange];
      if (cutoff) {
        const cutoffDate = new Date(now.getTime() - cutoff * 86400000);
        items = items.filter((item) => new Date(item.createdAt) >= cutoffDate);
      }
    }

    switch (filters.sort) {
      case "price_asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        items.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        items.sort((a, b) => b.views - a.views);
        break;
      default:
        items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return items;
  }, [filters]);

  return (
    <div className="min-h-screen bg-neutral">
      <Header />

      <main className="max-w-[1200px] mx-auto pb-20 md:pb-0">
        <div className="flex">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block w-[260px] shrink-0 p-4">
            <div className="sticky top-[76px]">
              <TradeFilter />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 px-4 py-4">
            {/* Sort & View Controls */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-body text-gray-600">
                {t(language, "trade.results_count")}: <strong>{filteredItems.length}</strong>{t(language, "trade.items_unit")}
              </p>

              <div className="flex items-center gap-2">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setFilterOpen(true)}
                  className="lg:hidden flex items-center gap-1 px-3 py-2 border border-gray-200 rounded-lg text-caption hover:bg-gray-100 transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  {t(language, "trade.filter_title")}
                </button>

                {/* Sort Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setSortOpen(!sortOpen)}
                    className="flex items-center gap-1 px-3 py-2 border border-gray-200 rounded-lg text-caption hover:bg-gray-100 transition-colors"
                  >
                    {sortLabels[filters.sort]}
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  {sortOpen && (
                    <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[140px] z-30">
                      {(["latest", "price_asc", "price_desc", "popular"] as const).map((s) => (
                        <button
                          key={s}
                          onClick={() => { setFilter({ sort: s }); setSortOpen(false); }}
                          className={`w-full text-left px-4 py-2 text-caption hover:bg-gray-100 transition-colors ${
                            filters.sort === s ? "text-primary font-medium" : ""
                          }`}
                        >
                          {sortLabels[s]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* View Toggle */}
                <div className="hidden sm:flex border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 ${viewMode === "grid" ? "bg-primary text-white" : "hover:bg-gray-100"}`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-primary text-white" : "hover:bg-gray-100"}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Items Grid/List */}
            {filteredItems.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-heading text-dark">{t(language, "common.no_results")}</p>
                <p className="text-body text-gray-400 mt-1">{t(language, "common.no_results_sub")}</p>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {filteredItems.map((item) => (
                  <TradeCard key={item.id} {...item} view="grid" />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredItems.map((item) => (
                  <TradeCard key={item.id} {...item} view="list" />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filter Sheet */}
      {filterOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFilterOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[80vh] overflow-y-auto">
            <TradeFilter onClose={() => setFilterOpen(false)} isMobile />
          </div>
        </div>
      )}

      <Footer />
      <BottomTab />
    </div>
  );
}
