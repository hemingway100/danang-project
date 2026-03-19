"use client";

import Link from "next/link";
import { useAuthStore } from "@/lib/store/authStore";

export default function Footer() {
  const { language } = useAuthStore();

  const descriptions = {
    ko: "다낭 지역 한국인·베트남인·외국인 모두를 위한 중고거래 & 커뮤니티 플랫폼",
    vi: "Nền tảng mua bán & cộng đồng cho người Hàn, Việt Nam và quốc tế tại Đà Nẵng",
    en: "Used goods marketplace & community platform for Koreans, Vietnamese, and everyone in Da Nang",
  };

  return (
    <footer className="hidden md:block bg-dark text-white">
      <div className="max-w-[1200px] mx-auto px-4 py-12">
        <div className="grid grid-cols-3 gap-8">
          {/* Col 1: Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl font-bold text-primary">다낭</span>
              <span className="text-caption text-gray-400">Da Nang</span>
            </div>
            <p className="text-caption text-gray-400 leading-relaxed">
              {descriptions[language]}
            </p>
          </div>

          {/* Col 2: Links */}
          <div>
            <h4 className="text-sub font-medium mb-4">Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-caption text-gray-400 hover:text-white transition-colors">
                  {language === "ko" ? "이용약관" : language === "vi" ? "Điều khoản" : "Terms of Service"}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-caption text-gray-400 hover:text-white transition-colors">
                  {language === "ko" ? "개인정보처리방침" : language === "vi" ? "Chính sách bảo mật" : "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-caption text-gray-400 hover:text-white transition-colors">
                  {language === "ko" ? "고객센터" : language === "vi" ? "Hỗ trợ" : "Support"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Social */}
          <div>
            <h4 className="text-sub font-medium mb-4">Social</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-caption hover:bg-white/20 transition-colors"
              >
                Zalo
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-caption hover:bg-white/20 transition-colors"
              >
                FB
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-caption hover:bg-white/20 transition-colors"
              >
                KT
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-caption text-gray-400">
          © 2025 다낭. Da Nang, Vietnam
        </div>
      </div>
    </footer>
  );
}
