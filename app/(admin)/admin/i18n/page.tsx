"use client";

import { useState } from "react";
import { Search, Edit3, X } from "lucide-react";

const sampleKeys = [
  { key: "nav.home", ko: "홈", vi: "Trang chủ", en: "Home" },
  { key: "nav.trade", ko: "중고거래", vi: "Mua bán", en: "Trade" },
  { key: "nav.community", ko: "커뮤니티", vi: "Cộng đồng", en: "Community" },
  { key: "nav.mypage", ko: "마이페이지", vi: "Trang cá nhân", en: "My Page" },
  { key: "nav.login", ko: "로그인", vi: "Đăng nhập", en: "Login" },
  { key: "nav.signup", ko: "회원가입", vi: "Đăng ký", en: "Sign Up" },
  { key: "home.hero_title", ko: "다낭에서 더 스마트하게 거래하세요", vi: "Giao dịch thông minh hơn tại Đà Nẵng", en: "Trade Smarter in Da Nang" },
  { key: "home.hero_sub", ko: "한국인 · 베트남인 · 외국인 모두를 위한 중고거래 & 커뮤니티", vi: "Chợ đồ cũ & Cộng đồng cho người Hàn, Việt và quốc tế", en: "Second-hand market & community for Korean, Vietnamese & international residents" },
  { key: "trade.price_negotiable", ko: "협의가능", vi: "Thương lượng", en: "Negotiable" },
  { key: "trade.status_selling", ko: "판매중", vi: "Đang bán", en: "For Sale" },
  { key: "trade.status_reserved", ko: "예약중", vi: "Đã đặt", en: "Reserved" },
  { key: "trade.status_sold", ko: "거래완료", vi: "Đã bán", en: "Sold" },
  { key: "common.search_placeholder", ko: "어떤 물건을 찾으세요?", vi: "Bạn tìm gì?", en: "What are you looking for?" },
  { key: "common.no_results", ko: "검색 결과가 없어요", vi: "Không tìm thấy kết quả", en: "No results found" },
  { key: "common.report", ko: "신고", vi: "Báo cáo", en: "Report" },
];

export default function AdminI18nPage() {
  const [search, setSearch] = useState("");
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [langFilter, setLangFilter] = useState<"all" | "ko" | "vi" | "en">("all");

  const filtered = sampleKeys.filter((item) =>
    !search || item.key.toLowerCase().includes(search.toLowerCase()) ||
    item.ko.includes(search) || item.vi.includes(search) || item.en.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-[1400px]">
      <h1 className="text-display text-dark mb-6">다국어 관리</h1>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="키 또는 번역 검색..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-body focus:border-primary outline-none"
          />
        </div>
        <div className="flex gap-1">
          {(["all", "ko", "vi", "en"] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => setLangFilter(lang)}
              className={`px-3 py-1.5 text-caption rounded-lg transition-colors ${
                langFilter === lang
                  ? "bg-primary text-white"
                  : "bg-white border border-gray-200 hover:border-primary"
              }`}
            >
              {lang === "all" ? "전체" : lang.toUpperCase()}
            </button>
          ))}
        </div>
        <span className="text-caption text-gray-400">{filtered.length}개 키</span>
      </div>

      <div className="bg-white rounded-card border border-gray-200 shadow-card overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-caption font-medium text-gray-500 min-w-[180px]">키</th>
              {(langFilter === "all" || langFilter === "ko") && (
                <th className="px-4 py-3 text-caption font-medium text-gray-500">🇰🇷 한국어</th>
              )}
              {(langFilter === "all" || langFilter === "vi") && (
                <th className="px-4 py-3 text-caption font-medium text-gray-500">🇻🇳 베트남어</th>
              )}
              {(langFilter === "all" || langFilter === "en") && (
                <th className="px-4 py-3 text-caption font-medium text-gray-500">🇺🇸 영어</th>
              )}
              <th className="px-4 py-3 text-caption font-medium text-gray-500 w-[60px]">수정</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((item) => (
              <tr key={item.key} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <code className="text-[12px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">{item.key}</code>
                </td>
                {(langFilter === "all" || langFilter === "ko") && (
                  <td className="px-4 py-3 text-body text-dark">{item.ko}</td>
                )}
                {(langFilter === "all" || langFilter === "vi") && (
                  <td className="px-4 py-3 text-body text-dark">{item.vi}</td>
                )}
                {(langFilter === "all" || langFilter === "en") && (
                  <td className="px-4 py-3 text-body text-dark">{item.en}</td>
                )}
                <td className="px-4 py-3">
                  <button
                    onClick={() => setEditingKey(editingKey === item.key ? null : item.key)}
                    className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-primary transition-colors"
                  >
                    {editingKey === item.key ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
