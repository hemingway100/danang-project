"use client";

import { useState } from "react";
import { Search, Eye, Trash2, Pin } from "lucide-react";
import { formatTimeAgo } from "@/lib/utils";
import communityPostsData from "@/lib/mock-data/community-posts.json";
import usersData from "@/lib/mock-data/users.json";

export default function AdminPostsPage() {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  const categories = ["all", ...Array.from(new Set(communityPostsData.map((p) => p.category)))];

  const filtered = communityPostsData.filter((post) => {
    const matchSearch = !search || post.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === "all" || post.category === catFilter;
    return matchSearch && matchCat;
  });

  return (
    <div className="max-w-[1400px]">
      <h1 className="text-display text-dark mb-6">커뮤니티 관리</h1>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="제목 검색..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-body focus:border-primary outline-none"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-body bg-white"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c === "all" ? "전체 카테고리" : c}</option>
          ))}
        </select>
        <span className="text-caption text-gray-400">{filtered.length}건</span>
      </div>

      <div className="bg-white rounded-card border border-gray-200 shadow-card overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-caption font-medium text-gray-500 w-[30px]"></th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500">제목</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden md:table-cell">작성자</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500">카테고리</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden sm:table-cell">조회</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden sm:table-cell">좋아요</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden lg:table-cell">등록일</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 w-[80px]">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((post) => {
              const author = usersData.find((u) => u.id === post.authorId);
              return (
                <tr key={post.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {post.isPinned && <Pin className="w-3.5 h-3.5 text-primary" />}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-body text-dark truncate max-w-[250px]">{post.title}</p>
                  </td>
                  <td className="px-4 py-3 text-caption text-gray-600 hidden md:table-cell">{author?.nickname || "-"}</td>
                  <td className="px-4 py-3">
                    <span className="text-badge px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{post.category}</span>
                  </td>
                  <td className="px-4 py-3 text-caption text-gray-500 hidden sm:table-cell">{post.views}</td>
                  <td className="px-4 py-3 text-caption text-gray-500 hidden sm:table-cell">{post.likes}</td>
                  <td className="px-4 py-3 text-caption text-gray-400 hidden lg:table-cell">{formatTimeAgo(post.createdAt, "ko")}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-primary transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-danger transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
