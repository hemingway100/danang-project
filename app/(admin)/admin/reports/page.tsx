"use client";

import { useState } from "react";
import { CheckCircle, XCircle, Clock, AlertTriangle } from "lucide-react";

const mockReports = [
  { id: "r1", type: "trade", targetId: "trade-005", targetTitle: "나이키 에어맥스 270 (265)", reason: "허위 매물 의심", reporter: "다낭이모", status: "pending", createdAt: "2026-03-18T10:00:00Z" },
  { id: "r2", type: "post", targetId: "post-010", targetTitle: "오늘 미케해변 일몰 사진", reason: "부적절한 내용", reporter: "한인맘", status: "resolved", createdAt: "2026-03-17T14:00:00Z" },
  { id: "r3", type: "user", targetId: "user-008", targetTitle: "VietTrader88", reason: "사기 의심 사용자", reporter: "SarahDN", status: "pending", createdAt: "2026-03-19T08:00:00Z" },
  { id: "r4", type: "trade", targetId: "trade-012", targetTitle: "다이슨 에어랩 세트", reason: "가품 판매 의심", reporter: "BeachLife", status: "dismissed", createdAt: "2026-03-16T09:00:00Z" },
  { id: "r5", type: "post", targetId: "post-015", targetTitle: "다낭 부동산 투자 후기", reason: "광고/스팸", reporter: "DaNangFoodie", status: "pending", createdAt: "2026-03-19T06:00:00Z" },
];

const statusConfig = {
  pending: { label: "대기중", icon: Clock, color: "bg-amber-100 text-amber-600" },
  resolved: { label: "처리완료", icon: CheckCircle, color: "bg-success/10 text-success" },
  dismissed: { label: "기각", icon: XCircle, color: "bg-gray-100 text-gray-500" },
};

const typeLabels: Record<string, string> = {
  trade: "거래글",
  post: "커뮤니티",
  user: "사용자",
};

export default function AdminReportsPage() {
  const [filter, setFilter] = useState("all");

  const filtered = mockReports.filter((r) => filter === "all" || r.status === filter);

  return (
    <div className="max-w-[1400px]">
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-display text-dark">신고 관리</h1>
        <span className="text-badge px-2.5 py-0.5 rounded-full bg-danger/10 text-danger">
          {mockReports.filter((r) => r.status === "pending").length}건 대기
        </span>
      </div>

      {/* Status Tabs */}
      <div className="flex gap-2 mb-4">
        {[
          { key: "all", label: "전체" },
          { key: "pending", label: "대기중" },
          { key: "resolved", label: "처리완료" },
          { key: "dismissed", label: "기각" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 rounded-lg text-caption transition-colors ${
              filter === tab.key
                ? "bg-primary text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:border-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Reports List */}
      <div className="space-y-3">
        {filtered.map((report) => {
          const config = statusConfig[report.status as keyof typeof statusConfig];
          const StatusIcon = config.icon;
          return (
            <div key={report.id} className="bg-white rounded-card border border-gray-200 shadow-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-badge px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {typeLabels[report.type]}
                    </span>
                    <span className={`text-badge px-2 py-0.5 rounded-full flex items-center gap-1 ${config.color}`}>
                      <StatusIcon className="w-3 h-3" />
                      {config.label}
                    </span>
                  </div>
                  <h3 className="text-body font-medium text-dark">{report.targetTitle}</h3>
                  <div className="flex items-center gap-1 mt-1.5 text-caption text-gray-400">
                    <AlertTriangle className="w-3 h-3 text-amber-500" />
                    <span className="text-gray-600">{report.reason}</span>
                    <span>·</span>
                    <span>신고자: {report.reporter}</span>
                  </div>
                </div>
                {report.status === "pending" && (
                  <div className="flex gap-2 shrink-0">
                    <button className="px-3 py-1.5 text-caption bg-success text-white rounded-lg hover:bg-success/90 transition-colors">
                      처리
                    </button>
                    <button className="px-3 py-1.5 text-caption border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
                      기각
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
