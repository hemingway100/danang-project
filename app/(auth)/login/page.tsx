"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import { Eye, EyeOff, MessageCircle, Smartphone } from "lucide-react";
import usersData from "@/lib/mock-data/users.json";

export default function LoginPage() {
  const router = useRouter();
  const { language, login } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError("");
    if (!email.trim() || !password.trim()) {
      setError(language === "ko" ? "이메일과 비밀번호를 입력해주세요" : "Please enter email and password");
      return;
    }

    setLoading(true);
    // Mock login - find user by email
    setTimeout(() => {
      const mockUser = usersData.find((u) => u.email === email);
      if (mockUser) {
        login({
          id: mockUser.id,
          nickname: mockUser.nickname,
          email: mockUser.email,
          avatar: null,
          region: mockUser.region,
          zaloId: mockUser.zaloId,
          messengerUrl: mockUser.messengerUrl,
        });
        router.push("/");
      } else {
        // Demo: log in as first user regardless
        const demoUser = usersData[0];
        login({
          id: demoUser.id,
          nickname: demoUser.nickname,
          email: demoUser.email,
          avatar: null,
          region: demoUser.region,
          zaloId: demoUser.zaloId,
          messengerUrl: demoUser.messengerUrl,
        });
        router.push("/");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-neutral flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-[32px] font-bold text-primary">다낭 중고거래 No.1</h1>
            <p className="text-caption text-gray-400 mt-1">Da Nang Community</p>
          </Link>
        </div>

        <div className="bg-white rounded-card border border-gray-200 shadow-card p-6">
          <h2 className="text-heading text-dark mb-6 text-center">
            {t(language, "nav.login")}
          </h2>

          {/* Email */}
          <div className="mb-4">
            <label className="text-caption font-medium text-dark block mb-1.5">
              {language === "ko" ? "이메일" : "Email"}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="text-caption font-medium text-dark block mb-1.5">
              {language === "ko" ? "비밀번호" : "Password"}
            </label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleLogin(); }}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none pr-12"
              />
              <button
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-caption text-danger mb-4">{error}</p>
          )}

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors disabled:opacity-60"
          >
            {loading
              ? (language === "ko" ? "로그인 중..." : "Logging in...")
              : t(language, "nav.login")}
          </button>

          {/* Social Login */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
              <div className="relative flex justify-center text-caption">
                <span className="px-3 bg-white text-gray-400">
                  {language === "ko" ? "간편 로그인" : "Quick Login"}
                </span>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-lg text-caption hover:bg-gray-50 transition-colors">
                <MessageCircle className="w-5 h-5 text-[#0068FF]" />
                Zalo
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-lg text-caption hover:bg-gray-50 transition-colors">
                <Smartphone className="w-5 h-5 text-[#00B2FF]" />
                Messenger
              </button>
            </div>
          </div>

          {/* Signup Link */}
          <p className="text-center text-caption text-gray-400 mt-6">
            {language === "ko" ? "아직 계정이 없으신가요?" : "Don't have an account?"}{" "}
            <Link href="/signup" className="text-primary font-medium hover:underline">
              {t(language, "nav.signup")}
            </Link>
          </p>
        </div>

        {/* Demo hint */}
        <p className="text-center text-[11px] text-gray-400 mt-4">
          {language === "ko"
            ? "데모: 아무 값이나 입력하면 로그인됩니다"
            : "Demo: Enter any value to log in"}
        </p>
      </div>
    </div>
  );
}
