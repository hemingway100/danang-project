"use client";

import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import BottomTab from "@/components/common/BottomTab";
import Footer from "@/components/common/Footer";
import { useAuthStore } from "@/lib/store/authStore";
import { useTradeStore } from "@/lib/store/tradeStore";
import { useCommunityStore } from "@/lib/store/communityStore";
import { t } from "@/lib/i18n";
import { getInitials } from "@/lib/utils";
import {
  User, Settings, Heart, MessageSquare, ShoppingBag, FileText,
  LogOut, ChevronRight, MapPin, Globe,
} from "lucide-react";
import tradesData from "@/lib/mock-data/trades.json";
import communityPostsData from "@/lib/mock-data/community-posts.json";

export default function MyPage() {
  const router = useRouter();
  const { user, isLoggedIn, language, logout } = useAuthStore();
  const { likedItems } = useTradeStore();
  const { likedPosts } = useCommunityStore();

  if (!isLoggedIn || !user) {
    return (
      <div className="min-h-screen bg-neutral">
        <Header />
        <main className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">🔒</div>
          <p className="text-heading text-dark mb-4">
            {language === "ko" ? "로그인이 필요합니다" : "Login Required"}
          </p>
          <button
            onClick={() => router.push("/login")}
            className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
          >
            {t(language, "nav.login")}
          </button>
        </main>
        <BottomTab />
      </div>
    );
  }

  const myTrades = tradesData.filter((item) => item.sellerId === user.id);
  const myPosts = communityPostsData.filter((p) => p.authorId === user.id);

  const menuSections = [
    {
      title: language === "ko" ? "나의 활동" : "My Activity",
      items: [
        {
          icon: <ShoppingBag className="w-5 h-5" />,
          label: language === "ko" ? "내 판매글" : "My Listings",
          value: `${myTrades.length}`,
          onClick: () => router.push("/trade"),
        },
        {
          icon: <FileText className="w-5 h-5" />,
          label: language === "ko" ? "내 커뮤니티 글" : "My Posts",
          value: `${myPosts.length}`,
          onClick: () => router.push("/community"),
        },
        {
          icon: <Heart className="w-5 h-5 text-primary" />,
          label: language === "ko" ? "관심 상품" : "Liked Items",
          value: `${likedItems.length}`,
          onClick: () => router.push("/trade"),
        },
        {
          icon: <MessageSquare className="w-5 h-5" />,
          label: language === "ko" ? "좋아요한 글" : "Liked Posts",
          value: `${likedPosts.length}`,
          onClick: () => router.push("/community"),
        },
      ],
    },
    {
      title: language === "ko" ? "설정" : "Settings",
      items: [
        {
          icon: <User className="w-5 h-5" />,
          label: language === "ko" ? "프로필 수정" : "Edit Profile",
          onClick: () => {},
        },
        {
          icon: <Globe className="w-5 h-5" />,
          label: language === "ko" ? "언어 설정" : "Language",
          value: language.toUpperCase(),
          onClick: () => {},
        },
        {
          icon: <Settings className="w-5 h-5" />,
          label: language === "ko" ? "알림 설정" : "Notifications",
          onClick: () => {},
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-neutral">
      <Header />

      <main className="max-w-2xl mx-auto pb-20 md:pb-0">
        {/* Profile Card */}
        <div className="mx-4 mt-4 bg-white rounded-card border border-gray-200 shadow-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-[22px] font-bold">
              {getInitials(user.nickname)}
            </div>
            <div className="flex-1">
              <h2 className="text-heading text-dark">{user.nickname}</h2>
              <p className="text-caption text-gray-400">{user.email}</p>
              <div className="flex items-center gap-1 mt-1 text-caption text-gray-500">
                <MapPin className="w-3 h-3" />
                {user.region || (language === "ko" ? "지역 미설정" : "No region")}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-gray-100">
            <div className="text-center">
              <p className="text-heading text-primary">{myTrades.length}</p>
              <p className="text-caption text-gray-400">{language === "ko" ? "판매글" : "Listings"}</p>
            </div>
            <div className="text-center">
              <p className="text-heading text-primary">{likedItems.length}</p>
              <p className="text-caption text-gray-400">{language === "ko" ? "관심상품" : "Likes"}</p>
            </div>
            <div className="text-center">
              <p className="text-heading text-primary">{myPosts.length}</p>
              <p className="text-caption text-gray-400">{language === "ko" ? "게시글" : "Posts"}</p>
            </div>
          </div>
        </div>

        {/* Menu Sections */}
        {menuSections.map((section) => (
          <div key={section.title} className="mx-4 mt-4">
            <h3 className="text-caption font-medium text-gray-400 mb-2 px-1">{section.title}</h3>
            <div className="bg-white rounded-card border border-gray-200 shadow-card divide-y divide-gray-100">
              {section.items.map((item) => (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-gray-500">{item.icon}</span>
                  <span className="flex-1 text-left text-body text-dark">{item.label}</span>
                  {item.value && <span className="text-caption text-gray-400">{item.value}</span>}
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <div className="mx-4 mt-4 mb-6">
          <button
            onClick={() => { logout(); router.push("/"); }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-white rounded-card border border-gray-200 shadow-card text-danger hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-body font-medium">
              {language === "ko" ? "로그아웃" : "Log out"}
            </span>
          </button>
        </div>
      </main>

      <Footer />
      <BottomTab />
    </div>
  );
}
