"use client";

import { useState, useMemo } from "react";
import Header from "@/components/common/Header";
import BottomTab from "@/components/common/BottomTab";
import Footer from "@/components/common/Footer";
import PostCard from "@/components/community/PostCard";
import { useCommunityStore } from "@/lib/store/communityStore";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import { ChevronDown } from "lucide-react";
import communityPostsData from "@/lib/mock-data/community-posts.json";

const categories = ["전체", "정보공유", "질문/답변", "맛집추천", "생활정보", "자유게시판"];

export default function CommunityPage() {
  const { language } = useAuthStore();
  const { activeCategory, setCategory } = useCommunityStore();
  const [sort, setSort] = useState<"latest" | "popular" | "comments">("latest");
  const [sortOpen, setSortOpen] = useState(false);

  const categoryLabels: Record<string, string> = {
    "전체": t(language, "community.cat_all"),
    "정보공유": t(language, "community.cat_info"),
    "질문/답변": t(language, "community.cat_qna"),
    "맛집추천": t(language, "community.cat_restaurant"),
    "생활정보": t(language, "community.cat_life"),
    "자유게시판": t(language, "community.cat_free"),
  };

  const sortLabels: Record<string, string> = {
    latest: language === "ko" ? "최신순" : language === "vi" ? "Mới nhất" : "Latest",
    popular: language === "ko" ? "인기순" : language === "vi" ? "Phổ biến" : "Popular",
    comments: language === "ko" ? "댓글많은순" : language === "vi" ? "Nhiều bình luận" : "Most Comments",
  };

  const filteredPosts = useMemo(() => {
    let posts = [...communityPostsData];

    if (activeCategory !== "전체") {
      posts = posts.filter((p) => p.category === activeCategory);
    }

    const pinned = posts.filter((p) => p.isPinned);
    const normal = posts.filter((p) => !p.isPinned);

    switch (sort) {
      case "popular":
        normal.sort((a, b) => b.likes - a.likes);
        break;
      case "comments":
        normal.sort((a, b) => b.commentCount - a.commentCount);
        break;
      default:
        normal.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return [...pinned, ...normal];
  }, [activeCategory, sort]);

  return (
    <div className="min-h-screen bg-neutral">
      <Header />

      <main className="max-w-[1200px] mx-auto pb-20 md:pb-0">
        {/* Category Tabs */}
        <div className="sticky top-[60px] z-20 bg-neutral border-b border-gray-200">
          <div className="flex overflow-x-auto px-4 gap-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-3 text-body whitespace-nowrap border-b-2 transition-colors ${
                  activeCategory === cat
                    ? "border-primary text-primary font-medium"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                }`}
              >
                {categoryLabels[cat] || cat}
              </button>
            ))}
          </div>
        </div>

        {/* Sort & Count */}
        <div className="px-4 py-3 flex items-center justify-between">
          <p className="text-caption text-gray-400">
            {filteredPosts.length}{language === "ko" ? "개의 글" : " posts"}
          </p>
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-1 px-3 py-1.5 text-caption text-gray-600 hover:text-primary transition-colors"
            >
              {sortLabels[sort]}
              <ChevronDown className="w-3 h-3" />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[120px] z-30">
                {(["latest", "popular", "comments"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSort(s); setSortOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-caption hover:bg-gray-100 transition-colors ${
                      sort === s ? "text-primary font-medium" : ""
                    }`}
                  >
                    {sortLabels[s]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Posts */}
        <div className="px-4 pb-6">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-heading text-dark">{t(language, "common.no_results")}</p>
              <p className="text-body text-gray-400 mt-1">{t(language, "common.no_results_sub")}</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} {...post} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
      <BottomTab />
    </div>
  );
}
