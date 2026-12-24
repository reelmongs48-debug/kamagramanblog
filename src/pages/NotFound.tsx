import { useEffect } from "react";
import { ArrowLeft, CircleAlert } from "lucide-react";
import { AppLink, useAppRouter } from "@/src/components/RouterContext";
import { applyClientSeo } from "@/src/lib/clientSeo";

export default function NotFound() {
  const { pathname } = useAppRouter();

  useEffect(() => {
    applyClientSeo(pathname);
  }, [pathname]);

  return (
    <main className="bg-paper-100 text-ink-900 py-24 px-4">
      <div className="max-w-lg mx-auto bg-paper-50 border border-paper-300 rounded-xl p-8 text-center space-y-5">
        <div className="w-12 h-12 mx-auto rounded-full bg-paper-200 flex items-center justify-center text-crimson-600">
          <CircleAlert className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs tracking-widest uppercase text-crimson-600 font-semibold">
            404 · PAGE NOT FOUND
          </p>
          <h1 className="font-serif text-3xl font-bold text-ink-900">
            요청하신 페이지를 찾을 수 없습니다.
          </h1>
          <p className="text-sm text-ink-700 leading-relaxed">
            주소가 변경되었거나 삭제되었을 수 있습니다. 중년활력 정력원 메인 페이지나
            활력관리 64편 아카이브로 이동해 보세요.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <AppLink
            href="/"
            className="inline-flex items-center gap-2 bg-ink-900 hover:bg-ink-800 text-paper-50 text-sm font-semibold px-5 py-3 rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span>홈으로 돌아가기</span>
          </AppLink>
          <AppLink
            href="/vitality-care"
            className="inline-flex items-center gap-2 border border-paper-300 hover:border-ink-900 text-ink-900 text-sm font-medium px-5 py-3 rounded-md transition-colors"
          >
            <span>활력관리 64편 보기</span>
          </AppLink>
        </div>
      </div>
    </main>
  );
}
