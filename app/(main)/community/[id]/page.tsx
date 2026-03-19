"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import Header from "@/components/common/Header";
import BottomTab from "@/components/common/BottomTab";
import { useAuthStore } from "@/lib/store/authStore";
import { useCommunityStore } from "@/lib/store/communityStore";
import { t } from "@/lib/i18n";
import { formatTimeAgo, getInitials } from "@/lib/utils";
import {
  Heart, Eye, MessageSquare, Share2, Flag, MoreHorizontal,
  ChevronLeft, Send,
} from "lucide-react";
import communityPostsData from "@/lib/mock-data/community-posts.json";
import usersData from "@/lib/mock-data/users.json";

interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
  likes: number;
}

const mockComments: Comment[] = [
  { id: "c1", authorId: "user-003", content: "정보 감사합니다! 도움이 많이 됐어요.", createdAt: "2026-03-18T10:00:00Z", likes: 5 },
  { id: "c2", authorId: "user-005", content: "K-마트 미케점은 저도 자주 가는데 물건이 다양해요.", createdAt: "2026-03-18T11:30:00Z", likes: 3 },
  { id: "c3", authorId: "user-001", content: "혹시 코리아타운 마켓 영업시간 아시나요?", createdAt: "2026-03-18T14:00:00Z", likes: 1 },
  { id: "c4", authorId: "user-007", content: "서울마트는 라면 종류가 가장 많습니다 ㅎㅎ", createdAt: "2026-03-19T08:00:00Z", likes: 2 },
];

export default function CommunityDetailPage() {
  const params = useParams();
  const { language, isLoggedIn } = useAuthStore();
  const { likedPosts, toggleLike } = useCommunityStore();

  const post = communityPostsData.find((p) => p.id === params.id);
  const author = post ? usersData.find((u) => u.id === post.authorId) : null;

  const [menuOpen, setMenuOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<Comment[]>(mockComments);

  if (!post) {
    return (
      <div className="min-h-screen bg-neutral">
        <Header />
        <main className="max-w-[1200px] mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">😢</div>
          <p className="text-heading text-dark">{t(language, "common.no_results")}</p>
        </main>
        <BottomTab />
      </div>
    );
  }

  const isLiked = likedPosts.includes(post.id);

  const categoryColors: Record<string, string> = {
    "정보공유": "bg-blue-100 text-blue-600",
    "질문/답변": "bg-amber-100 text-amber-600",
    "맛집추천": "bg-red-100 text-red-600",
    "생활정보": "bg-green-100 text-green-600",
    "자유게시판": "bg-purple-100 text-purple-600",
  };

  const handleSubmitComment = () => {
    if (!commentText.trim()) return;
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      authorId: "user-001",
      content: commentText.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    setComments((prev) => [...prev, newComment]);
    setCommentText("");
  };

  return (
    <div className="min-h-screen bg-neutral">
      <Header />

      <main className="max-w-3xl mx-auto pb-24 md:pb-8">
        {/* Back Navigation */}
        <div className="px-4 py-3">
          <Link href="/community" className="flex items-center gap-1 text-caption text-gray-400 hover:text-primary transition-colors">
            <ChevronLeft className="w-4 h-4" />
            {t(language, "nav.community")}
          </Link>
        </div>

        {/* Post Content */}
        <article className="bg-white mx-4 rounded-card border border-gray-200 shadow-card">
          <div className="p-4 md:p-6">
            {/* Category & Actions */}
            <div className="flex items-center justify-between mb-3">
              <span className={`text-badge px-2.5 py-0.5 rounded-full ${categoryColors[post.category] || "bg-gray-100 text-gray-600"}`}>
                {post.category}
              </span>
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[140px] z-30">
                    <button className="w-full flex items-center gap-2 px-4 py-2 text-caption hover:bg-gray-100">
                      <Share2 className="w-4 h-4" />{language === "ko" ? "공유하기" : "Share"}
                    </button>
                    <button className="w-full flex items-center gap-2 px-4 py-2 text-caption text-danger hover:bg-gray-100">
                      <Flag className="w-4 h-4" />{t(language, "common.report")}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Title */}
            <h1 className="text-heading md:text-display text-dark">{post.title}</h1>

            {/* Author & Meta */}
            <div className="flex items-center gap-3 mt-3 pb-4 border-b border-gray-100">
              {author && (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white text-badge font-medium">
                    {getInitials(author.nickname)}
                  </div>
                  <div>
                    <p className="text-caption font-medium text-dark">{author.nickname}</p>
                    <p className="text-[11px] text-gray-400">{formatTimeAgo(post.createdAt, language)}</p>
                  </div>
                </div>
              )}
              <div className="ml-auto flex items-center gap-3 text-caption text-gray-400">
                <span className="flex items-center gap-0.5"><Eye className="w-3.5 h-3.5" />{post.views}</span>
              </div>
            </div>

            {/* Content */}
            <div className="mt-4 text-body text-gray-700 whitespace-pre-line leading-relaxed">
              {post.content}
            </div>

            {/* Like & Stats */}
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-4">
              <button
                onClick={() => toggleLike(post.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full border transition-colors ${
                  isLiked
                    ? "border-primary text-primary bg-primary/5"
                    : "border-gray-200 text-gray-400 hover:border-primary hover:text-primary"
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? "fill-primary" : ""}`} />
                <span className="text-caption font-medium">{t(language, "common.like")} {post.likes + (isLiked ? 1 : 0)}</span>
              </button>
              <span className="flex items-center gap-1 text-caption text-gray-400">
                <MessageSquare className="w-4 h-4" />
                {t(language, "common.comment")} {comments.length}
              </span>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <section className="mx-4 mt-4">
          <h3 className="text-sub font-medium text-dark mb-3">
            {t(language, "common.comment")} {comments.length}
          </h3>

          <div className="bg-white rounded-card border border-gray-200 shadow-card divide-y divide-gray-100">
            {comments.map((comment) => {
              const commentAuthor = usersData.find((u) => u.id === comment.authorId);
              return (
                <div key={comment.id} className="px-4 py-3.5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-[11px] font-medium text-gray-600">
                      {getInitials(commentAuthor?.nickname || "익명")}
                    </div>
                    <span className="text-caption font-medium text-dark">{commentAuthor?.nickname || "익명"}</span>
                    <span className="text-[11px] text-gray-400">{formatTimeAgo(comment.createdAt, language)}</span>
                  </div>
                  <p className="text-body text-gray-600 ml-9">{comment.content}</p>
                  <div className="ml-9 mt-1.5">
                    <button className="text-[11px] text-gray-400 hover:text-primary flex items-center gap-0.5 transition-colors">
                      <Heart className="w-3 h-3" /> {comment.likes}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Comment Input */}
        <div className="fixed bottom-16 md:bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-40">
          <div className="max-w-3xl mx-auto flex items-center gap-2">
            {isLoggedIn ? (
              <>
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleSubmitComment(); }}
                  placeholder={language === "ko" ? "댓글을 입력하세요..." : "Write a comment..."}
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-full text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
                <button
                  onClick={handleSubmitComment}
                  disabled={!commentText.trim()}
                  className="p-2.5 bg-primary text-white rounded-full hover:bg-primary-hover transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="flex-1 text-center px-4 py-2.5 border border-gray-200 rounded-full text-body text-gray-400 hover:border-primary hover:text-primary transition-colors"
              >
                {language === "ko" ? "로그인 후 댓글을 작성할 수 있습니다" : "Login to comment"}
              </Link>
            )}
          </div>
        </div>
      </main>

      <BottomTab />
    </div>
  );
}
