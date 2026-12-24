import { useState } from "react";
import { ArrowRight, Menu, ShoppingCart, X } from "lucide-react";
import { NAV_LINKS, PURCHASE_URL } from "@/src/constants/site";
import { BrandMark } from "@/src/components/VisualAssets";
import { AppLink } from "@/src/components/RouterContext";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 bg-paper-50/95 backdrop-blur-md border-b border-paper-300">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <AppLink
          href="/#top"
          className="inline-flex items-center gap-2.5 shrink-0 text-ink-900 hover:opacity-85 transition-opacity"
          aria-label="중년활력 정력원 홈"
        >
          <BrandMark className="w-8 h-8 shrink-0" />
          <span className="font-serif text-lg font-bold tracking-tight whitespace-nowrap">
            중년활력 정력원
          </span>
        </AppLink>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-6 lg:gap-8 shrink-0"
          aria-label="주요 메뉴"
        >
          {NAV_LINKS.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-800 hover:text-crimson-600 transition-colors whitespace-nowrap"
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PURCHASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-crimson-600 hover:bg-ink-900 text-paper-50 text-base sm:text-lg font-extrabold tracking-tight px-5 py-2.5 rounded-md transition-colors whitespace-nowrap min-h-[46px] shadow-sm"
            aria-label="정력원 구매 페이지 열기"
          >
            <ShoppingCart className="w-5 h-5 text-amber-400 shrink-0" />
            <span>구매하기</span>
            <ArrowRight className="w-4 h-4 text-amber-400 shrink-0 hidden sm:inline" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-paper-300 text-ink-900 hover:bg-paper-200 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-paper-50 border-b border-paper-300 shadow-lg px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="모바일 메뉴">
            {NAV_LINKS.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 min-h-[44px] text-base font-medium text-ink-900 rounded-md hover:bg-paper-200 transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-ink-700" />
              </AppLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
