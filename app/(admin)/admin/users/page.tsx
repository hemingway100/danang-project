"use client";

import { useState } from "react";
import { Search, Shield, Ban, Mail } from "lucide-react";
import { getInitials, formatTimeAgo } from "@/lib/utils";
import usersData from "@/lib/mock-data/users.json";

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");

  const filtered = usersData.filter((user) => {
    return !search || user.nickname.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="max-w-[1400px]">
      <h1 className="text-display text-dark mb-6">사용자 관리</h1>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="닉네임 또는 이메일 검색..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-body focus:border-primary outline-none"
          />
        </div>
        <span className="text-caption text-gray-400">{filtered.length}명</span>
      </div>

      <div className="bg-white rounded-card border border-gray-200 shadow-card overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-caption font-medium text-gray-500">사용자</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden md:table-cell">이메일</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden sm:table-cell">지역</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden lg:table-cell">가입일</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500">역할</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 w-[100px]">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white text-badge font-medium">
                      {getInitials(user.nickname)}
                    </div>
                    <span className="text-body text-dark">{user.nickname}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-caption text-gray-500 hidden md:table-cell">{user.email}</td>
                <td className="px-4 py-3 text-caption text-gray-500 hidden sm:table-cell">{user.region}</td>
                <td className="px-4 py-3 text-caption text-gray-400 hidden lg:table-cell">{formatTimeAgo(user.joinedAt, "ko")}</td>
                <td className="px-4 py-3">
                  <span className={`text-badge px-2 py-0.5 rounded-full ${
                    user.id === "user-001" ? "bg-primary/10 text-primary" : "bg-gray-100 text-gray-500"
                  }`}>
                    {user.id === "user-001" ? "관리자" : "일반"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-primary transition-colors" title="메일 보내기">
                      <Mail className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-secondary transition-colors" title="권한 변경">
                      <Shield className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-danger transition-colors" title="차단">
                      <Ban className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
