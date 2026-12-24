import { ArrowRight } from "lucide-react";
import { PURCHASE_URL } from "@/src/constants/site";
import { BrandMark } from "@/src/components/VisualAssets";
import { AppLink } from "@/src/components/RouterContext";

export function Footer() {
  return (
    <footer className="bg-ink-950 text-paper-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <AppLink href="/#top" className="inline-flex items-center gap-3 text-paper-50">
              <BrandMark className="w-8 h-8" />
              <span className="font-serif text-lg font-bold tracking-tight">
                중년활력 정력원
              </span>
            </AppLink>
            <p className="text-sm text-paper-300 leading-relaxed max-w-md">
              40~60대 중년 남성의 건강한 활력과 생활 균형을 위한 정보 안내 공간입니다.
              본 페이지의 내용은 의학적 진단이나 처방을 대신하지 않으며, 의약품 관련 선택은 반드시 의사 또는 약사와 상의하세요.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              NAVIGATION
            </p>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              <li>
                <AppLink href="/#product" className="hover:text-paper-50 transition-colors">
                  제품 안내
                </AppLink>
              </li>
              <li>
                <AppLink href="/#safety" className="hover:text-paper-50 transition-colors">
                  안전 정보
                </AppLink>
              </li>
              <li>
                <AppLink href="/#analysis" className="hover:text-paper-50 transition-colors">
                  정보분석
                </AppLink>
              </li>
              <li>
                <AppLink href="/#guide" className="hover:text-paper-50 transition-colors">
                  정보가이드
                </AppLink>
              </li>
              <li>
                <AppLink href="/#mens-story" className="hover:text-paper-50 transition-colors">
                  남성공감 93편
                </AppLink>
              </li>
              <li>
                <AppLink href="/vitality-care" className="hover:text-paper-50 transition-colors">
                  활력관리 64편
                </AppLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              CONSULT &amp; ORDER
            </p>
            <p className="text-sm text-paper-300">
              현재 복용 중인 약과 건강 상태를 먼저 점검한 뒤 문의하세요.
            </p>
            <a
              href={PURCHASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-paper-50 transition-colors"
            >
              <span>구매·상담 안내 바로가기</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-paper-300/80">
          <span>© 2026 JUNGNYEOKWON · KAMAGRAMAN.BLOG · 정보 제공 목적</span>
          <span className="font-mono">4060 MATURE VITALITY ARCHIVE</span>
        </div>
      </div>
    </footer>
  );
}
