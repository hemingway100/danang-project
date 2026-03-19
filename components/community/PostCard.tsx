"use client";

import Link from "next/link";
import { Heart, MessageSquare, Eye, Pin } from "lucide-react";
import { useAuthStore } from "@/lib/store/authStore";
import { useCommunityStore } from "@/lib/store/communityStore";
import { formatTimeAgo } from "@/lib/utils";
import usersData from "@/lib/mock-data/users.json";

interface PostCardProps {
  id: string;
  category: string;
  title: string;
  content: string;
  authorId: string;
  images: string[];
  likes: number;
  commentCount: number;
  views: number;
  isPinned: boolean;
  createdAt: string;
}

export default function PostCard({
  id,
  category,
  title,
  content,
  authorId,
  likes,
  commentCount,
  views,
  isPinned,
  createdAt,
}: PostCardProps) {
  const { language } = useAuthStore();
  const { likedPosts, toggleLike } = useCommunityStore();
  const isLiked = likedPosts.includes(id);
  const author = usersData.find((u) => u.id === authorId);

  const categoryColors: Record<string, string> = {
    "정보공유": "bg-blue-100 text-blue-600",
    "질문/답변": "bg-amber-100 text-amber-600",
    "맛집추천": "bg-red-100 text-red-600",
    "생활정보": "bg-green-100 text-green-600",
    "자유게시판": "bg-purple-100 text-purple-600",
  };

  return (
    <div className="bg-white rounded-card border border-gray-200 shadow-card hover:shadow-md transition-shadow">
      <Link href={`/community/${id}`} className="block px-4 pt-4 pb-3">
        <div className="flex items-center gap-2 mb-2">
          {isPinned && (
            <span className="flex items-center gap-0.5 text-badge text-primary">
              <Pin className="w-3 h-3" />
              {language === "ko" ? "고정" : "Pinned"}
            </span>
          )}
          <span className={`text-badge px-2 py-0.5 rounded-full ${categoryColors[category] || "bg-gray-100 text-gray-600"}`}>
            {category}
          </span>
        </div>
        <h3 className="text-body font-medium text-dark line-clamp-1">{title}</h3>
        <p className="text-caption text-gray-400 mt-1 line-clamp-2">{content}</p>
      </Link>

      <div className="px-4 pb-3 flex items-center justify-between border-t border-gray-100 pt-2.5">
        <div className="flex items-center gap-1">
          <span className="text-caption text-gray-500">{author?.nickname || "익명"}</span>
          <span className="text-caption text-gray-300">·</span>
          <span className="text-caption text-gray-400">{formatTimeAgo(createdAt, language)}</span>
        </div>
        <div className="flex items-center gap-3 text-caption text-gray-400">
          <span className="flex items-center gap-0.5">
            <Eye className="w-3 h-3" />
            {views}
          </span>
          <button
            onClick={(e) => { e.preventDefault(); toggleLike(id); }}
            className={`flex items-center gap-0.5 transition-colors ${isLiked ? "text-primary" : "hover:text-primary"}`}
          >
            <Heart className={`w-3 h-3 ${isLiked ? "fill-primary" : ""}`} />
            {likes + (isLiked ? 1 : 0)}
          </button>
          <span className="flex items-center gap-0.5">
            <MessageSquare className="w-3 h-3" />
            {commentCount}
          </span>
        </div>
      </div>
    </div>
  );
}
