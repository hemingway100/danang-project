"use client";

import Header from "@/components/common/Header";
import BottomTab from "@/components/common/BottomTab";
import Footer from "@/components/common/Footer";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import Link from "next/link";
import { Heart, MessageSquare, Eye, ChevronRight, TrendingUp } from "lucide-react";
import TradeCard from "@/components/trade/TradeCard";
import tradesData from "@/lib/mock-data/trades.json";
import communityPostsData from "@/lib/mock-data/community-posts.json";
import usersData from "@/lib/mock-data/users.json";
import categoriesData from "@/lib/mock-data/categories.json";
import { formatTimeAgo, getInitials } from "@/lib/utils";

const categoryColors: Record<string, { bg: string; text: string }> = {
  "정보공유": { bg: "bg-blue-50", text: "text-blue-600" },
  "맛집추천": { bg: "bg-orange-50", text: "text-orange-600" },
  "질문/답변": { bg: "bg-purple-50", text: "text-purple-600" },
  "생활정보": { bg: "bg-green-50", text: "text-green-600" },
  "자유게시판": { bg: "bg-gray-100", text: "text-gray-600" },
};

function getUser(authorId: string) {
  return usersData.find((u) => u.id === authorId);
}

export default function HomePage() {
  const { language } = useAuthStore();

  const latestTrades = tradesData.slice(0, 8);
  const popularPosts = [...communityPostsData]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-neutral">
      <Header />

      <main className="max-w-[1200px] mx-auto pb-20 md:pb-0">
        {/* Hero Banner */}
        <section className="px-4 py-10 md:py-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-b-2xl">
          <div className="max-w-2xl mx-auto text-center md:text-left md:max-w-none md:flex md:items-center md:justify-between">
            <div className="md:max-w-lg">
              <h1 className="text-display md:text-[36px] md:font-bold text-dark mb-3">
                {t(language, "home.hero_title")}
              </h1>
              <p className="text-body text-gray-600 mb-6">
                {t(language, "home.hero_sub")}
              </p>
              <div className="flex gap-3 justify-center md:justify-start">
                <Link
                  href="/trade"
                  className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
                >
                  {t(language, "home.cta_trade")}
                </Link>
                <Link
                  href="/community"
                  className="px-6 py-3 border border-gray-200 bg-white rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  {t(language, "home.cta_community")}
                </Link>
              </div>
            </div>
            <div className="hidden lg:flex w-[340px] h-[340px] shrink-0">
              <img
                src="/hero-vietnam.svg"
                alt="Vietnam Da Nang illustration"
                className="w-full h-full object-contain drop-shadow-lg"
              />
            </div>
          </div>
        </section>

        {/* Category Quick Menu */}
        <section className="px-4 py-8">
          <div className="flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:grid-rows-2 md:gap-4 md:overflow-visible">
            {categoriesData.map((cat) => (
              <Link
                key={cat.id}
                href={`/trade?category=${encodeURIComponent(cat.name.ko)}`}
                className="flex flex-col items-center gap-2 min-w-[72px] group"
              >
                <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xl group-hover:bg-primary group-hover:border-primary transition-colors shadow-sm">
                  {cat.icon}
                </div>
                <span className="text-caption text-gray-600 whitespace-nowrap group-hover:text-primary transition-colors">
                  {cat.name[language as keyof typeof cat.name] || cat.name.ko}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Community Posts - Card Grid */}
        <section className="px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-heading text-dark">{t(language, "home.section_community")}</h2>
            </div>
            <Link
              href="/community"
              className="text-caption text-gray-400 hover:text-primary flex items-center gap-1 transition-colors"
            >
              {t(language, "home.see_more")}
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularPosts.map((post) => {
              const author = getUser(post.authorId);
              const colors = categoryColors[post.category] || { bg: "bg-gray-100", text: "text-gray-600" };
              return (
                <Link
                  key={post.id}
                  href={`/community/${post.id}`}
                  className="group bg-white rounded-card border border-gray-200 shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden flex flex-col"
                >
                  {/* Card Header */}
                  <div className="px-4 pt-4 pb-2 flex items-center justify-between">
                    <span className={`text-badge px-2.5 py-0.5 rounded-full font-medium ${colors.bg} ${colors.text}`}>
                      {post.category}
                    </span>
                    <span className="text-caption text-gray-400">
                      {formatTimeAgo(post.createdAt, language)}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="px-4 pb-3 flex-1">
                    <h3 className="text-body font-medium text-dark group-hover:text-primary transition-colors line-clamp-2 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-caption text-gray-400 line-clamp-2 leading-relaxed">
                      {post.content.replace(/\n/g, " ")}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-[10px] font-medium">
                        {getInitials(author?.nickname || "U")}
                      </div>
                      <span className="text-caption text-gray-600 truncate max-w-[100px]">
                        {author?.nickname || "Unknown"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-caption text-gray-400">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {post.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3.5 h-3.5" />
                        {post.commentCount}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Latest Trades */}
        <section className="px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-heading text-dark">
              {t(language, "home.section_latest")}
            </h2>
            <Link
              href="/trade"
              className="text-caption text-gray-400 hover:text-primary flex items-center gap-1 transition-colors"
            >
              {t(language, "home.see_more")}
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {latestTrades.map((item) => (
              <TradeCard key={item.id} {...item} view="grid" />
            ))}
          </div>
        </section>

        {/* Region Banner */}
        <section className="px-4 py-6 mb-4">
          <div className="bg-secondary/10 border-l-4 border-secondary rounded-lg p-5">
            <p className="text-body font-medium text-dark">
              📍 {t(language, "home.region_title")}
            </p>
            <p className="text-caption text-gray-600 mt-1">
              {t(language, "home.region_sub")}
            </p>
            <button className="mt-3 text-caption text-secondary font-medium hover:underline">
              {t(language, "home.region_cta")}
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <BottomTab />
    </div>
  );
}
