"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/common/Header";
import BottomTab from "@/components/common/BottomTab";
import Footer from "@/components/common/Footer";
import TradeCard from "@/components/trade/TradeCard";
import PostCard from "@/components/community/PostCard";
import EmptyState from "@/components/common/EmptyState";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import { Search } from "lucide-react";
import tradesData from "@/lib/mock-data/trades.json";
import communityPostsData from "@/lib/mock-data/community-posts.json";

function SearchContent() {
  const searchParams = useSearchParams();
  const { language } = useAuthStore();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<"all" | "trade" | "community">("all");

  const tradeResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return tradesData.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  const communityResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return communityPostsData.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
    );
  }, [query]);

  const totalCount = tradeResults.length + communityResults.length;

  const tabs = [
    { key: "all" as const, label: language === "ko" ? "전체" : "All", count: totalCount },
    { key: "trade" as const, label: t(language, "nav.trade"), count: tradeResults.length },
    { key: "community" as const, label: t(language, "nav.community"), count: communityResults.length },
  ];

  return (
    <>
      {/* Search Bar */}
      <div className="px-4 py-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(language, "common.search_placeholder")}
            autoFocus
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl text-body bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>
      </div>

      {query.trim() && (
        <>
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex px-4 gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2.5 text-body border-b-2 transition-colors ${
                    activeTab === tab.key
                      ? "border-primary text-primary font-medium"
                      : "border-transparent text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="px-4 py-4">
            {totalCount === 0 ? (
              <EmptyState
                icon="🔍"
                title={t(language, "common.no_results")}
                subtitle={t(language, "common.no_results_sub")}
              />
            ) : (
              <>
                {(activeTab === "all" || activeTab === "trade") && tradeResults.length > 0 && (
                  <section className="mb-6">
                    {activeTab === "all" && (
                      <h3 className="text-sub font-medium text-dark mb-3">
                        {t(language, "nav.trade")} ({tradeResults.length})
                      </h3>
                    )}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {tradeResults.map((item) => (
                        <TradeCard key={item.id} {...item} view="grid" />
                      ))}
                    </div>
                  </section>
                )}

                {(activeTab === "all" || activeTab === "community") && communityResults.length > 0 && (
                  <section>
                    {activeTab === "all" && (
                      <h3 className="text-sub font-medium text-dark mb-3">
                        {t(language, "nav.community")} ({communityResults.length})
                      </h3>
                    )}
                    <div className="flex flex-col gap-3">
                      {communityResults.map((post) => (
                        <PostCard key={post.id} {...post} />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        </>
      )}

      {!query.trim() && (
        <div className="px-4 py-12 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-body text-gray-400">
            {language === "ko" ? "검색어를 입력해주세요" : "Enter a search term"}
          </p>
        </div>
      )}
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-neutral">
      <Header />
      <main className="max-w-[1200px] mx-auto pb-20 md:pb-0">
        <Suspense fallback={<div className="px-4 py-12 text-center text-gray-400">로딩 중...</div>}>
          <SearchContent />
        </Suspense>
      </main>
      <Footer />
      <BottomTab />
    </div>
  );
}
