"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import BottomTab from "@/components/common/BottomTab";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import { ImagePlus, X, ChevronDown } from "lucide-react";

const categories = ["정보공유", "질문/답변", "맛집추천", "생활정보", "자유게시판"];

export default function CommunityNewPage() {
  const router = useRouter();
  const { language, isLoggedIn } = useAuthStore();

  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const categoryLabels: Record<string, string> = {
    "정보공유": t(language, "community.cat_info"),
    "질문/답변": t(language, "community.cat_qna"),
    "맛집추천": t(language, "community.cat_restaurant"),
    "생활정보": t(language, "community.cat_life"),
    "자유게시판": t(language, "community.cat_free"),
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      if (images.length >= 5) return;
      const reader = new FileReader();
      reader.onload = () => {
        setImages((prev) => {
          if (prev.length >= 5) return prev;
          return [...prev, reader.result as string];
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!category) errs.category = language === "ko" ? "카테고리를 선택해주세요" : "Required";
    if (!title.trim()) errs.title = language === "ko" ? "제목을 입력해주세요" : "Required";
    if (!content.trim()) errs.content = language === "ko" ? "내용을 입력해주세요" : "Required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSubmitted(true);
    setTimeout(() => {
      router.push("/community");
    }, 1500);
  };

  const isValid = category && title.trim() && content.trim();

  if (!isLoggedIn) {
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

  if (submitted) {
    return (
      <div className="min-h-screen bg-neutral">
        <Header />
        <main className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">✅</div>
          <p className="text-heading text-dark">
            {language === "ko" ? "글이 등록되었습니다!" : "Post published!"}
          </p>
          <p className="text-body text-gray-400 mt-2">
            {language === "ko" ? "커뮤니티로 이동합니다..." : "Redirecting..."}
          </p>
        </main>
        <BottomTab />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral">
      <Header />

      <main className="max-w-2xl mx-auto px-4 py-6 pb-24 md:pb-8">
        <h1 className="text-heading text-dark mb-6">
          {t(language, "common.write_community")}
        </h1>

        {/* Category */}
        <div className="mb-4">
          <label className="text-sub font-medium text-dark block mb-1.5">
            {t(language, "trade.filter_category")} <span className="text-danger">*</span>
          </label>
          <div className="relative">
            <select
              value={category}
              onChange={(e) => { setCategory(e.target.value); setErrors((p) => ({ ...p, category: "" })); }}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body appearance-none bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            >
              <option value="">{language === "ko" ? "카테고리 선택" : "Select category"}</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {categoryLabels[cat] || cat}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          {errors.category && <p className="text-caption text-danger mt-1">{errors.category}</p>}
        </div>

        {/* Title */}
        <div className="mb-4">
          <label className="text-sub font-medium text-dark block mb-1.5">
            {language === "ko" ? "제목" : "Title"} <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => { if (e.target.value.length <= 60) setTitle(e.target.value); setErrors((p) => ({ ...p, title: "" })); }}
            placeholder={language === "ko" ? "제목을 입력하세요" : "Enter title"}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <p className="text-caption text-gray-400 mt-1 text-right">{title.length}/60</p>
          {errors.title && <p className="text-caption text-danger mt-1">{errors.title}</p>}
        </div>

        {/* Content */}
        <div className="mb-4">
          <label className="text-sub font-medium text-dark block mb-1.5">
            {language === "ko" ? "내용" : "Content"} <span className="text-danger">*</span>
          </label>
          <textarea
            value={content}
            onChange={(e) => { if (e.target.value.length <= 3000) setContent(e.target.value); setErrors((p) => ({ ...p, content: "" })); }}
            placeholder={language === "ko" ? "내용을 입력하세요" : "Write your post"}
            rows={8}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body resize-none focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <p className="text-caption text-gray-400 mt-1 text-right">{content.length}/3000</p>
          {errors.content && <p className="text-caption text-danger mt-1">{errors.content}</p>}
        </div>

        {/* Image Upload */}
        <div className="mb-6">
          <label className="text-sub font-medium text-dark block mb-2">
            {language === "ko" ? "이미지" : "Images"} ({images.length}/5)
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {images.length < 5 && (
              <label className="aspect-square border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                <ImagePlus className="w-6 h-6 text-gray-400" />
                <span className="text-caption text-gray-400 mt-1">
                  {language === "ko" ? "추가" : "Add"}
                </span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
              </label>
            )}
            {images.map((img, i) => (
              <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                <img src={img} alt="" className="w-full h-full object-cover" />
                <button
                  onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => router.back()}
            className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-body font-medium hover:bg-gray-100 transition-colors"
          >
            {t(language, "common.cancel")}
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className="flex-1 px-4 py-3 bg-primary text-white rounded-lg text-body font-medium hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t(language, "trade.write_post")}
          </button>
        </div>
      </main>

      <BottomTab />
    </div>
  );
}
