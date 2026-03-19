"use client";

import { useState } from "react";
import { Search, Eye, Trash2 } from "lucide-react";
import { formatPrice, formatTimeAgo } from "@/lib/utils";
import tradesData from "@/lib/mock-data/trades.json";
import usersData from "@/lib/mock-data/users.json";

export default function AdminTradesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = tradesData.filter((item) => {
    const matchSearch = !search || item.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || item.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="max-w-[1400px]">
      <h1 className="text-display text-dark mb-6">중고거래 관리</h1>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="상품명 검색..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-body focus:border-primary outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-body bg-white"
        >
          <option value="all">전체 상태</option>
          <option value="판매중">판매중</option>
          <option value="예약중">예약중</option>
          <option value="거래완료">거래완료</option>
        </select>
        <span className="text-caption text-gray-400">{filtered.length}건</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-card border border-gray-200 shadow-card overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-caption font-medium text-gray-500">상품명</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden md:table-cell">판매자</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500">가격</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden sm:table-cell">지역</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500">상태</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 hidden lg:table-cell">등록일</th>
              <th className="px-4 py-3 text-caption font-medium text-gray-500 w-[80px]">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((item) => {
              const seller = usersData.find((u) => u.id === item.sellerId);
              return (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <p className="text-body text-dark truncate max-w-[200px]">{item.title}</p>
                    <p className="text-[11px] text-gray-400">{item.category}</p>
                  </td>
                  <td className="px-4 py-3 text-caption text-gray-600 hidden md:table-cell">{seller?.nickname || "-"}</td>
                  <td className="px-4 py-3 text-caption text-primary font-medium">
                    {item.priceNegotiable ? "협의" : formatPrice(item.price)}
                  </td>
                  <td className="px-4 py-3 text-caption text-gray-500 hidden sm:table-cell">{item.region}</td>
                  <td className="px-4 py-3">
                    <span className={`text-badge px-2 py-0.5 rounded-full ${
                      item.status === "판매중" ? "bg-success/10 text-success" :
                      item.status === "예약중" ? "bg-primary/10 text-primary" :
                      "bg-gray-100 text-gray-500"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-caption text-gray-400 hidden lg:table-cell">
                    {formatTimeAgo(item.createdAt, "ko")}
                  </td>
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
