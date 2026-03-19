"use client";

import { ShoppingBag, FileText, Users, Flag, TrendingUp, Eye } from "lucide-react";
import tradesData from "@/lib/mock-data/trades.json";
import communityPostsData from "@/lib/mock-data/community-posts.json";
import usersData from "@/lib/mock-data/users.json";

const stats = [
  {
    label: "전체 거래글",
    value: tradesData.length,
    change: "+3 이번주",
    icon: ShoppingBag,
    color: "bg-primary/10 text-primary",
  },
  {
    label: "커뮤니티 글",
    value: communityPostsData.length,
    change: "+5 이번주",
    icon: FileText,
    color: "bg-secondary/10 text-secondary",
  },
  {
    label: "가입 사용자",
    value: usersData.length,
    change: "+2 이번주",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    label: "신고 접수",
    value: 3,
    change: "1건 처리 대기",
    icon: Flag,
    color: "bg-red-100 text-red-600",
  },
];

const recentTrades = tradesData.slice(0, 5);
const recentPosts = communityPostsData.slice(0, 5);

export default function AdminDashboard() {
  return (
    <div className="max-w-[1400px]">
      <h1 className="text-display text-dark mb-6">대시보드</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-card border border-gray-200 shadow-card p-4">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-[28px] font-bold text-dark">{stat.value}</p>
            <p className="text-caption text-gray-400 mt-0.5">{stat.label}</p>
            <p className="text-[11px] text-success mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Charts Area (Simplified bars) */}
      <div className="grid lg:grid-cols-2 gap-4 mb-8">
        {/* Category Distribution */}
        <div className="bg-white rounded-card border border-gray-200 shadow-card p-5">
          <h3 className="text-sub font-medium text-dark mb-4">카테고리별 거래 현황</h3>
          <div className="space-y-3">
            {(() => {
              const cats: Record<string, number> = {};
              tradesData.forEach((t) => { cats[t.category] = (cats[t.category] || 0) + 1; });
              const max = Math.max(...Object.values(cats));
              return Object.entries(cats).map(([cat, count]) => (
                <div key={cat}>
                  <div className="flex items-center justify-between text-caption mb-1">
                    <span className="text-gray-600">{cat}</span>
                    <span className="text-gray-400">{count}건</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${(count / max) * 100}%` }}
                    />
                  </div>
                </div>
              ));
            })()}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-white rounded-card border border-gray-200 shadow-card p-5">
          <h3 className="text-sub font-medium text-dark mb-4">거래 상태 현황</h3>
          <div className="space-y-3">
            {(() => {
              const statusMap: Record<string, { count: number; color: string }> = {
                "판매중": { count: 0, color: "bg-success" },
                "예약중": { count: 0, color: "bg-primary" },
                "거래완료": { count: 0, color: "bg-gray-400" },
              };
              tradesData.forEach((t) => { if (statusMap[t.status]) statusMap[t.status].count++; });
              const total = tradesData.length;
              return Object.entries(statusMap).map(([status, { count, color }]) => (
                <div key={status}>
                  <div className="flex items-center justify-between text-caption mb-1">
                    <span className="text-gray-600">{status}</span>
                    <span className="text-gray-400">{count}건 ({Math.round(count / total * 100)}%)</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${color}`}
                      style={{ width: `${(count / total) * 100}%` }}
                    />
                  </div>
                </div>
              ));
            })()}
          </div>

          {/* Simple Pie Chart Visual */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="w-24 h-24 rounded-full border-8 border-success relative">
              <div className="absolute inset-0 flex items-center justify-center text-caption font-medium text-dark">
                {tradesData.length}건
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-caption">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span>판매중</span>
              </div>
              <div className="flex items-center gap-2 text-caption">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span>예약중</span>
              </div>
              <div className="flex items-center gap-2 text-caption">
                <div className="w-3 h-3 rounded-full bg-gray-400" />
                <span>거래완료</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Recent Trades */}
        <div className="bg-white rounded-card border border-gray-200 shadow-card p-5">
          <h3 className="text-sub font-medium text-dark mb-4">최근 등록 거래</h3>
          <div className="divide-y divide-gray-100">
            {recentTrades.map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-body text-dark truncate">{item.title}</p>
                  <p className="text-caption text-gray-400">{item.category} · {item.region}</p>
                </div>
                <span className={`shrink-0 ml-3 text-badge px-2 py-0.5 rounded-full ${
                  item.status === "판매중" ? "bg-success/10 text-success" :
                  item.status === "예약중" ? "bg-primary/10 text-primary" :
                  "bg-gray-100 text-gray-500"
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="bg-white rounded-card border border-gray-200 shadow-card p-5">
          <h3 className="text-sub font-medium text-dark mb-4">최근 커뮤니티 글</h3>
          <div className="divide-y divide-gray-100">
            {recentPosts.map((post) => (
              <div key={post.id} className="py-2.5 flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-body text-dark truncate">{post.title}</p>
                  <p className="text-caption text-gray-400">{post.category} · <Eye className="w-3 h-3 inline" /> {post.views}</p>
                </div>
                <span className="shrink-0 ml-3 text-caption text-gray-400">
                  ❤ {post.likes}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
