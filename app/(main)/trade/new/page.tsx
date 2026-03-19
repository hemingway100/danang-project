"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import BottomTab from "@/components/common/BottomTab";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import { ImagePlus, X, ChevronDown } from "lucide-react";
import categoriesData from "@/lib/mock-data/categories.json";

const regions = ["미케해변", "한강변", "다낭 시내", "호이안", "다낭 외곽"];
const conditions = [
  { value: "새상품", key: "condition_new" },
  { value: "거의새것", key: "condition_like_new" },
  { value: "상태좋음", key: "condition_good" },
  { value: "사용감있음", key: "condition_used" },
];

export default function TradeNewPage() {
  const router = useRouter();
  const { language, isLoggedIn } = useAuthStore();

  const [images, setImages] = useState<string[]>([]);
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [negotiable, setNegotiable] = useState(false);
  const [region, setRegion] = useState("");
  const [condition, setCondition] = useState("");
  const [description, setDescription] = useState("");
  const [zaloId, setZaloId] = useState("");
  const [messengerUrl, setMessengerUrl] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newImages: string[] = [];
    Array.from(files).forEach((file) => {
      if (images.length + newImages.length >= 10) return;
      const reader = new FileReader();
      reader.onload = () => {
        setImages((prev) => {
          if (prev.length >= 10) return prev;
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
    if (!title.trim()) errs.title = language === "ko" ? "상품명을 입력해주세요" : "Required";
    if (!negotiable && !price) errs.price = language === "ko" ? "가격을 입력해주세요" : "Required";
    if (!region) errs.region = language === "ko" ? "거래 지역을 선택해주세요" : "Required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSubmitted(true);
    setTimeout(() => {
      router.push("/trade");
    }, 1500);
  };

  const isValid = category && title.trim() && (negotiable || price) && region;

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
            {language === "ko" ? "등록이 완료되었습니다!" : "Item registered!"}
          </p>
          <p className="text-body text-gray-400 mt-2">
            {language === "ko" ? "중고거래 목록으로 이동합니다..." : "Redirecting..."}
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
          {t(language, "trade.register_item")}
        </h1>

        {/* Image Upload */}
        <div className="mb-6">
          <label className="text-sub font-medium text-dark block mb-2">
            {language === "ko" ? "이미지" : "Images"} ({images.length}/10)
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {images.length < 10 && (
              <label className="aspect-square border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                <ImagePlus className="w-6 h-6 text-gray-400" />
                <span className="text-caption text-gray-400 mt-1">
                  {language === "ko" ? "사진 추가" : "Add"}
                </span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
              </label>
            )}
            {images.map((img, i) => (
              <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                <img src={img} alt="" className="w-full h-full object-cover" />
                {i === 0 && (
                  <span className="absolute top-1 left-1 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded">
                    {language === "ko" ? "대표" : "Main"}
                  </span>
                )}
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
              {categoriesData.map((cat) => (
                <option key={cat.id} value={cat.name.ko}>
                  {cat.icon} {cat.name[language as keyof typeof cat.name] || cat.name.ko}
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
            {language === "ko" ? "상품명" : "Title"} <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => { if (e.target.value.length <= 40) setTitle(e.target.value); setErrors((p) => ({ ...p, title: "" })); }}
            placeholder={language === "ko" ? "상품명을 입력하세요" : "Enter item title"}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <p className="text-caption text-gray-400 mt-1 text-right">{title.length}/40</p>
          {errors.title && <p className="text-caption text-danger mt-1">{errors.title}</p>}
        </div>

        {/* Price */}
        <div className="mb-4">
          <label className="text-sub font-medium text-dark block mb-1.5">
            {language === "ko" ? "가격" : "Price"} (VND) <span className="text-danger">*</span>
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => { setPrice(e.target.value); setErrors((p) => ({ ...p, price: "" })); }}
            disabled={negotiable}
            placeholder="0"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none disabled:bg-gray-100 disabled:text-gray-400"
          />
          <label className="flex items-center gap-2 mt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={negotiable}
              onChange={(e) => setNegotiable(e.target.checked)}
              className="w-4 h-4 rounded border-gray-200 text-primary focus:ring-primary"
            />
            <span className="text-body text-gray-600">{t(language, "trade.price_negotiable")}</span>
          </label>
          {errors.price && <p className="text-caption text-danger mt-1">{errors.price}</p>}
        </div>

        {/* Region */}
        <div className="mb-4">
          <label className="text-sub font-medium text-dark block mb-1.5">
            {t(language, "trade.filter_region")} <span className="text-danger">*</span>
          </label>
          <div className="relative">
            <select
              value={region}
              onChange={(e) => { setRegion(e.target.value); setErrors((p) => ({ ...p, region: "" })); }}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body appearance-none bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            >
              <option value="">{language === "ko" ? "지역 선택" : "Select region"}</option>
              {regions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          {errors.region && <p className="text-caption text-danger mt-1">{errors.region}</p>}
        </div>

        {/* Condition */}
        <div className="mb-4">
          <label className="text-sub font-medium text-dark block mb-1.5">
            {language === "ko" ? "상품 상태" : "Condition"}
          </label>
          <div className="flex flex-wrap gap-2">
            {conditions.map((c) => (
              <button
                key={c.value}
                onClick={() => setCondition(c.value)}
                className={`px-4 py-2 rounded-lg border text-body transition-colors ${
                  condition === c.value
                    ? "bg-primary text-white border-primary"
                    : "border-gray-200 text-gray-600 hover:border-primary"
                }`}
              >
                {t(language, `trade.${c.key}`)}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="text-sub font-medium text-dark block mb-1.5">
            {language === "ko" ? "상품 설명" : "Description"}
          </label>
          <textarea
            value={description}
            onChange={(e) => { if (e.target.value.length <= 1000) setDescription(e.target.value); }}
            placeholder={language === "ko" ? "상품에 대한 설명을 입력하세요" : "Describe your item"}
            rows={5}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body resize-none focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <p className="text-caption text-gray-400 mt-1 text-right">{description.length}/1000</p>
        </div>

        {/* Contact Info */}
        <div className="mb-6">
          <label className="text-sub font-medium text-dark block mb-1.5">
            {language === "ko" ? "연락처 설정" : "Contact Info"}
          </label>
          <div className="space-y-3">
            <input
              type="text"
              value={zaloId}
              onChange={(e) => setZaloId(e.target.value)}
              placeholder="Zalo ID"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
            <input
              type="text"
              value={messengerUrl}
              onChange={(e) => setMessengerUrl(e.target.value)}
              placeholder="Messenger URL (m.me/...)"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-body font-medium hover:bg-gray-100 transition-colors">
            {language === "ko" ? "임시저장" : "Save Draft"}
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className="flex-1 px-4 py-3 bg-primary text-white rounded-lg text-body font-medium hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t(language, "trade.register_item")}
          </button>
        </div>
      </main>

      <BottomTab />
    </div>
  );
}
