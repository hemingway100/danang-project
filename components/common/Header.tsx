"use client";

import Link from "next/link";
import { Search, Bell, Menu, X, Globe, Moon, Sun } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "@/lib/store/authStore";
import { t } from "@/lib/i18n";
import { getInitials } from "@/lib/utils";

export default function Header() {
  const { user, isLoggedIn, language, setLanguage, darkMode, toggleDarkMode } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const langLabels = {
    ko: "🇰🇷 한국어",
    vi: "🇻🇳 Tiếng Việt",
    en: "🇺🇸 English",
  };

  return (
    <header className="sticky top-0 z-50 h-[56px] md:h-[60px] border-b border-gray-200 bg-white/92 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 shrink-0">
          <span className="text-xl font-bold text-primary">다낭</span>
          <span className="text-caption text-gray-400 hidden sm:block">Da Nang</span>
        </Link>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={t(language, "common.search_placeholder")}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-gray-100"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Search Icon - Mobile */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Search className="w-5 h-5 text-gray-600" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title={darkMode ? "Light Mode" : "Dark Mode"}
          >
            {darkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-gray-600" />}
          </button>

          {/* Language Switcher */}
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Globe className="w-5 h-5 text-gray-600" />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[160px] z-50">
                {(["ko", "vi", "en"] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => { setLanguage(lang); setLangOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-body hover:bg-gray-100 transition-colors ${
                      language === lang ? "bg-primary/10 text-primary" : ""
                    }`}
                  >
                    {langLabels[lang]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notification - Logged in */}
          {isLoggedIn && (
            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
            </button>
          )}

          {/* Auth Buttons */}
          {isLoggedIn ? (
            <Link
              href="/my"
              className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-badge font-medium"
            >
              {user?.avatar ? (
                <img src={user.avatar} alt="" className="w-full h-full rounded-full object-cover" />
              ) : (
                getInitials(user?.nickname || "U")
              )}
            </Link>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link
                href="/login"
                className="px-4 py-2 text-body border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {t(language, "nav.login")}
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 text-body bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
              >
                {t(language, "nav.signup")}
              </Link>
            </div>
          )}

          {/* Hamburger - Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-gray-600" />
            ) : (
              <Menu className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {searchOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={t(language, "common.search_placeholder")}
              autoFocus
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-body focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none bg-gray-100"
            />
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg">
          <nav className="p-4 flex flex-col gap-2">
            <Link href="/" className="px-4 py-3 rounded-lg hover:bg-gray-100 text-body" onClick={() => setMobileMenuOpen(false)}>
              {t(language, "nav.home")}
            </Link>
            <Link href="/trade" className="px-4 py-3 rounded-lg hover:bg-gray-100 text-body" onClick={() => setMobileMenuOpen(false)}>
              {t(language, "nav.trade")}
            </Link>
            <Link href="/community" className="px-4 py-3 rounded-lg hover:bg-gray-100 text-body" onClick={() => setMobileMenuOpen(false)}>
              {t(language, "nav.community")}
            </Link>
            {!isLoggedIn && (
              <div className="flex gap-2 mt-2">
                <Link
                  href="/login"
                  className="flex-1 text-center px-4 py-2.5 border border-gray-200 rounded-lg text-body"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(language, "nav.login")}
                </Link>
                <Link
                  href="/signup"
                  className="flex-1 text-center px-4 py-2.5 bg-primary text-white rounded-lg text-body"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(language, "nav.signup")}
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
