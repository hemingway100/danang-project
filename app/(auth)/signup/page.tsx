"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import { Eye, EyeOff, ChevronDown } from "lucide-react";

const regions = ["미케해변", "한강변", "다낭 시내", "호이안", "다낭 외곽"];

export default function SignupPage() {
  const router = useRouter();
  const { language, login } = useAuthStore();

  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [region, setRegion] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!nickname.trim()) errs.nickname = language === "ko" ? "닉네임을 입력해주세요" : "Required";
    if (!email.trim()) errs.email = language === "ko" ? "이메일을 입력해주세요" : "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = language === "ko" ? "올바른 이메일 형식이 아닙니다" : "Invalid email";
    if (!password) errs.password = language === "ko" ? "비밀번호를 입력해주세요" : "Required";
    else if (password.length < 6) errs.password = language === "ko" ? "6자 이상 입력해주세요" : "Min 6 characters";
    if (password !== passwordConfirm) errs.passwordConfirm = language === "ko" ? "비밀번호가 일치하지 않습니다" : "Passwords don't match";
    if (!region) errs.region = language === "ko" ? "지역을 선택해주세요" : "Required";
    if (!agreed) errs.agreed = language === "ko" ? "이용약관에 동의해주세요" : "Please agree to terms";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSignup = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      login({
        id: "user-new",
        nickname,
        email,
        avatar: null,
        region,
        zaloId: "",
        messengerUrl: "",
      });
      router.push("/");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-neutral flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-block">
            <h1 className="text-[32px] font-bold text-primary">다낭</h1>
            <p className="text-caption text-gray-400 mt-1">Da Nang Community</p>
          </Link>
        </div>

        <div className="bg-white rounded-card border border-gray-200 shadow-card p-6">
          <h2 className="text-heading text-dark mb-6 text-center">
            {t(language, "nav.signup")}
          </h2>

          {/* Nickname */}
          <div className="mb-4">
            <label className="text-caption font-medium text-dark block mb-1.5">
              {language === "ko" ? "닉네임" : "Nickname"} <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => { if (e.target.value.length <= 20) setNickname(e.target.value); setErrors((p) => ({ ...p, nickname: "" })); }}
              placeholder={language === "ko" ? "닉네임 (2-20자)" : "Nickname (2-20 chars)"}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
            {errors.nickname && <p className="text-caption text-danger mt-1">{errors.nickname}</p>}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="text-caption font-medium text-dark block mb-1.5">
              {language === "ko" ? "이메일" : "Email"} <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
              placeholder="email@example.com"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
            {errors.email && <p className="text-caption text-danger mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="text-caption font-medium text-dark block mb-1.5">
              {language === "ko" ? "비밀번호" : "Password"} <span className="text-danger">*</span>
            </label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: "" })); }}
                placeholder={language === "ko" ? "6자 이상" : "Min 6 characters"}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none pr-12"
              />
              <button
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && <p className="text-caption text-danger mt-1">{errors.password}</p>}
          </div>

          {/* Password Confirm */}
          <div className="mb-4">
            <label className="text-caption font-medium text-dark block mb-1.5">
              {language === "ko" ? "비밀번호 확인" : "Confirm Password"} <span className="text-danger">*</span>
            </label>
            <input
              type={showPw ? "text" : "password"}
              value={passwordConfirm}
              onChange={(e) => { setPasswordConfirm(e.target.value); setErrors((p) => ({ ...p, passwordConfirm: "" })); }}
              placeholder={language === "ko" ? "비밀번호 재입력" : "Re-enter password"}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
            {errors.passwordConfirm && <p className="text-caption text-danger mt-1">{errors.passwordConfirm}</p>}
          </div>

          {/* Region */}
          <div className="mb-4">
            <label className="text-caption font-medium text-dark block mb-1.5">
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

          {/* Terms */}
          <div className="mb-6">
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => { setAgreed(e.target.checked); setErrors((p) => ({ ...p, agreed: "" })); }}
                className="w-4 h-4 rounded border-gray-200 text-primary focus:ring-primary mt-0.5"
              />
              <span className="text-caption text-gray-600">
                {language === "ko"
                  ? "이용약관 및 개인정보 처리방침에 동의합니다"
                  : "I agree to the Terms of Service and Privacy Policy"}
              </span>
            </label>
            {errors.agreed && <p className="text-caption text-danger mt-1">{errors.agreed}</p>}
          </div>

          {/* Signup Button */}
          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors disabled:opacity-60"
          >
            {loading
              ? (language === "ko" ? "가입 중..." : "Signing up...")
              : t(language, "nav.signup")}
          </button>

          {/* Login Link */}
          <p className="text-center text-caption text-gray-400 mt-6">
            {language === "ko" ? "이미 계정이 있으신가요?" : "Already have an account?"}{" "}
            <Link href="/login" className="text-primary font-medium hover:underline">
              {t(language, "nav.login")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
