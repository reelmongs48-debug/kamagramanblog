import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  CircleAlert,
  Clock3,
  Expand,
  FileCheck2,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Type,
  X,
} from "lucide-react";
import {
  ANALYSIS_ITEMS,
  CHECKLIST_ROWS,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  GUIDE_ITEMS,
  PRE_CHECK_ITEMS,
  PURCHASE_URL,
  SAFETY_ITEMS,
} from "@/src/constants/site";
import { mensStories, storyPath } from "@/src/data/stories";
import {
  ProductArtwork,
  StoryEditorialVisual,
} from "@/src/components/VisualAssets";
import { AppLink, useAppRouter } from "@/src/components/RouterContext";
import { applyClientSeo } from "@/src/lib/clientSeo";

const STORY_CATEGORIES = [
  "전체",
  "골프",
  "피로회복",
  "술자리",
  "자신감",
  "에너지",
  "정보 가이드",
  "중장년 활력관리",
] as const;

const RECOMMENDED_INDEXES = [2, 3, 20, 21];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const { showToast } = useAppRouter();
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [storyFilter, setStoryFilter] = useState<string>("전체");
  const [storySearch, setStorySearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);
  const [openStoryIdx, setOpenStoryIdx] = useState<number | null>(null);
  const [storyFontScale, setStoryFontScale] = useState(1);

  useEffect(() => {
    applyClientSeo("/");
  }, []);

  const filteredStories = useMemo(() => {
    const query = storySearch.trim().toLowerCase();
    return mensStories.filter((story) => {
      const matchesCategory =
        storyFilter === "전체" ||
        story.category.includes(storyFilter) ||
        (storyFilter === "피로회복" &&
          (story.category.includes("과로") || story.category.includes("활력")));
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        story.title.toLowerCase().includes(query) ||
        story.excerpt.toLowerCase().includes(query) ||
        story.category.toLowerCase().includes(query)
      );
    });
  }, [storyFilter, storySearch]);

  const displayedStories = useMemo(
    () => filteredStories.slice(0, visibleCount),
    [filteredStories, visibleCount]
  );

  const activeGallery = GALLERY_ITEMS[selectedGalleryIdx];
  const openStory = openStoryIdx !== null ? mensStories[openStoryIdx] : null;

  const handleShareStory = async () => {
    if (!openStory || openStoryIdx === null) return;
    const url = `${window.location.origin}${storyPath(openStoryIdx)}`;
    const shareData = {
      title: openStory.title,
      text: openStory.excerpt,
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share unsupported, fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      showToast("글 링크가 복사되었습니다. 카카오톡 등에 붙여넣어 공유하세요.");
    } catch {
      showToast("브라우저 주소창의 URL을 복사해 공유할 수 있습니다.");
    }
  };

  return (
    <div id="top" className="bg-paper-100 text-ink-900">
      {/* 1. Asymmetric Dark Ink Hero */}
      <section className="relative bg-ink-900 text-paper-50 overflow-hidden">
        <div className="border-b border-white/10 bg-ink-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-paper-300">
            <span className="font-medium text-paper-100">
              의약품 성분 포함 제품 · 구매 전 의사·약사 상담 권장
            </span>
            <span className="font-mono tracking-wider text-amber-400">
              4060 MATURE VITALITY · KAMAGRAMAN.BLOG
            </span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber-400">
                01 · JUNGNYEOKWON · MATURE VITALITY
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.1rem] font-bold leading-[1.24] text-paper-50">
                중년남성건강 활력부터,
                <br />
                <a
                  href={PURCHASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 underline decoration-amber-400/40 underline-offset-8 hover:text-paper-50 transition-colors"
                >
                  정력원
                </a>{" "}
                정보를 먼저 정확히 확인하세요.
              </h1>

              <p className="text-base sm:text-lg text-paper-200 leading-relaxed max-w-xl">
                성급한 선택보다 중요한 것은 내 몸과 복용 중인 약에 맞는지 확인하는 일입니다.
                카마그라 오랄젤리의 성분·제형 정보와 복용 전 체크 포인트를 차분히 정리했습니다.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToId("product")}
                  className="inline-flex items-center gap-2.5 bg-amber-400 hover:bg-amber-500 text-ink-950 font-extrabold text-lg sm:text-xl px-7 py-4 rounded-md transition-colors min-h-[58px] shadow-md"
                >
                  <span>정력원 제품 보기</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId("safety")}
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-amber-400/70 text-paper-50 font-semibold text-base sm:text-lg px-6 py-4 rounded-md transition-colors min-h-[58px]"
                >
                  <span>복용 전 확인하기</span>
                  <ArrowDown className="w-4 h-4 text-amber-400" />
                </button>
              </div>

              <div className="pt-2 flex items-center gap-2.5 text-sm text-paper-300">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>정보 제공 목적 · 과장된 효능 보장 없이 사실 기반 안내</span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl border border-white/15 bg-ink-950/70 p-3 sm:p-4 shadow-2xl">
                <a
                  href={PURCHASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl overflow-hidden group focus-visible:outline-none"
                  aria-label="카마그라 오랄젤리 100mg 구매 페이지 열기"
                >
                  <ProductArtwork
                    variant="week-pack"
                    theme="dark"
                    className="transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </a>

                <div className="mt-3 px-2 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-paper-300 border-t border-white/10">
                  <span className="font-mono text-amber-400">
                    PRODUCT 01 · KAMAGRA ORAL JELLY 100MG
                  </span>
                  <span>정품 표기·성분·보관 상태 확인 권장</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Horizontal 3-Column Pre-Check Rail */}
      <section className="bg-paper-200 border-y border-paper-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-paper-300">
            {PRE_CHECK_ITEMS.map((item) => (
              <div key={item.no} className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex items-start gap-4">
                <span className="font-mono text-sm font-semibold text-crimson-600 tabular-nums pt-0.5">
                  {item.no}
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-base text-ink-900">{item.title}</h2>
                    <span className="text-xs text-ink-700 font-medium">· {item.subtitle}</span>
                  </div>
                  <p className="text-sm text-ink-700 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Product Showcase & Interactive Gallery Inspection */}
      <section id="product" className="py-16 lg:py-24 bg-paper-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Editorial Margin Rail */}
            <aside className="lg:col-span-3 space-y-3">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink-700 tabular-nums">
                03 · PRODUCT
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900 leading-snug">
                중년남성건강 위한
                <br />
                정확한 제품 정보
              </h2>
              <p className="text-sm text-ink-700 leading-relaxed">
                물 없이 간편하게 섭취할 수 있는 젤리형 제형부터 정제형 사양, 정품 확인 포인트까지
                구매 전 반드시 확인할 내용을 담았습니다.
              </p>
            </aside>

            {/* Primary Product Module + Interactive Gallery */}
            <div className="lg:col-span-9 space-y-10">
              {/* Spotlight Split */}
              <div className="bg-paper-50 border border-paper-300 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 p-4 bg-paper-200/60 flex items-center justify-center border-b md:border-b-0 md:border-r border-paper-300">
                  <a
                    href={PURCHASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full rounded-lg overflow-hidden hover:opacity-95 transition-opacity"
                    aria-label="카마그라 오랄젤리 7가지 맛 구성 구매 페이지 열기"
                  >
                    <ProductArtwork variant="seven-flavors" theme="light" />
                  </a>
                </div>
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="font-mono text-xs uppercase tracking-widest text-crimson-600 font-semibold">
                      JUNGNYEOKWON · ORAL JELLY 100MG
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-ink-900">
                      카마그라 오랄젤리 100mg 안내
                    </h3>
                    <p className="text-sm sm:text-base text-ink-700 leading-relaxed">
                      실데나필 성분을 포함한 젤리형 제품입니다. 개인의 심혈관 상태, 혈압, 복용 중인 약물에 따라
                      적정 용량과 복용 가능 여부가 달라지므로 전문가 확인이 우선입니다.
                    </p>
                  </div>

                  <dl className="grid grid-cols-3 gap-4 py-4 border-y border-paper-300 text-sm">
                    <div>
                      <dt className="text-xs text-ink-700">제형</dt>
                      <dd className="font-bold text-ink-900 mt-0.5">젤리형 · 정제형</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-700">주요 확인</dt>
                      <dd className="font-bold text-ink-900 mt-0.5 tabular-nums">100mg 성분</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-700">우선순위</dt>
                      <dd className="font-bold text-crimson-600 mt-0.5">전문의 상담</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={PURCHASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 bg-crimson-600 hover:bg-ink-900 text-paper-50 font-extrabold text-lg sm:text-xl px-7 py-4 rounded-md transition-colors min-h-[56px] shadow-sm"
                    >
                      <ShoppingCart className="w-5 h-5 text-amber-400" />
                      <span>구매하기</span>
                      <ArrowRight className="w-5 h-5 text-amber-400" />
                    </a>
                    <button
                      type="button"
                      onClick={() => scrollToId("safety")}
                      className="inline-flex items-center gap-2 border border-paper-300 hover:border-ink-900 text-ink-900 font-semibold text-base px-5 py-4 rounded-md transition-colors min-h-[56px]"
                    >
                      <span>복용 전 주의사항</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Interactive Product Inspection Gallery */}
              <div id="gallery" className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-paper-300 pb-4">
                  <div>
                    <p className="font-mono text-xs tracking-widest uppercase text-ink-700">
                      03—A · PRODUCT GALLERY
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink-900 mt-1">
                      제품 구성과 확인 포인트를 선택해 살펴보세요
                    </h3>
                  </div>
                  <span className="text-xs text-ink-700">
                    이미지를 클릭하면 구매 안내 페이지로 이동합니다
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Large Inspection Viewer */}
                  <div className="lg:col-span-7 bg-paper-50 border border-paper-300 rounded-xl p-4 space-y-3">
                    <a
                      href={PURCHASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg overflow-hidden"
                      aria-label={`${activeGallery.label} 구매 페이지 열기`}
                    >
                      <ProductArtwork variant={activeGallery.id} theme="light" />
                    </a>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-paper-300">
                      <div>
                        <strong className="block text-base text-ink-900">
                          {activeGallery.label}
                        </strong>
                        <span className="text-xs text-ink-700">
                          {activeGallery.note} · <span className="font-mono">{activeGallery.spec}</span>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(selectedGalleryIdx)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-900 border border-paper-300 hover:bg-paper-200 px-3 py-2 rounded-md transition-colors min-h-[38px]"
                      >
                        <Expand className="w-3.5 h-3.5" />
                        <span>크게 보기</span>
                      </button>
                    </div>
                  </div>

                  {/* Variant Selector List */}
                  <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                    {GALLERY_ITEMS.map((item, idx) => {
                      const active = idx === selectedGalleryIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedGalleryIdx(idx)}
                          className={`text-left px-4 py-3.5 rounded-lg border transition-colors flex items-center justify-between gap-3 min-h-[56px] ${
                            active
                              ? "bg-ink-900 text-paper-50 border-ink-900"
                              : "bg-paper-50 text-ink-900 border-paper-300 hover:border-ink-700"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-mono text-xs tabular-nums ${
                                  active ? "text-amber-400" : "text-ink-700"
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span className="font-semibold text-sm truncate">
                                {item.label}
                              </span>
                            </div>
                            <p
                              className={`text-xs mt-0.5 truncate ${
                                active ? "text-paper-300" : "text-ink-700"
                              }`}
                            >
                              {item.note}
                            </p>
                          </div>
                          <span
                            className={`font-mono text-[11px] shrink-0 ${
                              active ? "text-amber-400" : "text-ink-700"
                            }`}
                          >
                            {item.dose}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="제품 사양 크게 보기"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-ink-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-paper-50 border border-paper-300 rounded-xl max-w-3xl w-full p-5 sm:p-6 space-y-4 relative shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="확대 창 닫기"
              className="absolute top-4 right-4 w-10 h-10 rounded-md border border-paper-300 flex items-center justify-center text-ink-900 hover:bg-paper-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-12">
              <p className="font-mono text-xs text-crimson-600 uppercase">
                PRODUCT INSPECTION
              </p>
              <h3 className="font-serif text-xl font-bold text-ink-900">
                {GALLERY_ITEMS[lightboxIndex].label}
              </h3>
            </div>

            <a
              href={PURCHASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg overflow-hidden border border-paper-300"
            >
              <ProductArtwork variant={GALLERY_ITEMS[lightboxIndex].id} theme="light" />
            </a>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-paper-300 text-sm">
              <span className="text-ink-700">
                {GALLERY_ITEMS[lightboxIndex].note} · {GALLERY_ITEMS[lightboxIndex].spec}
              </span>
              <a
                href={PURCHASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink-900 text-paper-50 font-semibold px-4 py-2.5 rounded-md hover:bg-ink-800"
              >
                <span>구매 페이지 열기</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 4. Clinical Safety Section (Deep Navy Contrast) */}
      <section id="safety" className="py-16 lg:py-24 bg-ink-900 text-paper-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <aside className="lg:col-span-4 space-y-4">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber-400">
                04 · SAFETY NOTICE
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-paper-50 leading-snug">
                복용 전, 이 네 가지를
                <br />
                반드시 확인해 주세요.
              </h2>
              <p className="text-sm sm:text-base text-paper-300 leading-relaxed">
                건강 상태와 복용 중인 약에 따라 주의가 필요합니다. 아래 항목 중 하나라도 해당된다면
                제품 선택보다 먼저 의료진과 상담하세요.
              </p>
            </aside>

            <div className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/15 border border-white/15 rounded-xl overflow-hidden">
                {SAFETY_ITEMS.map((item) => (
                  <div
                    key={item.no}
                    className={`p-6 sm:p-7 space-y-3 ${
                      item.accent ? "bg-ink-800" : "bg-ink-900"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-amber-400 tabular-nums">
                        {item.no}
                      </span>
                      {item.accent ? (
                        <ShieldCheck className="w-5 h-5 text-amber-400" />
                      ) : (
                        <CircleAlert className="w-5 h-5 text-paper-300" />
                      )}
                    </div>
                    <h3 className="font-bold text-lg text-paper-50">{item.title}</h3>
                    <p className="text-sm text-paper-200 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-3.5 p-5 rounded-lg bg-ink-950/70 border border-amber-400/30 text-sm text-paper-200 leading-relaxed">
                <CircleAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-paper-50">중요 의료 안내:</strong> 카마그라는 의약품 성분을 포함할 수 있습니다.
                  본 페이지는 의학적 진단이나 처방을 대신하지 않으며, 복용 후 어지럼증·흉통 등 이상 증상이 있을 경우
                  즉시 사용을 중단하고 의료기관의 도움을 받으세요.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Comparison Checklist Table */}
      <section id="compare" className="py-16 lg:py-20 bg-paper-50 border-b border-paper-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink-700">
                05 · SIMPLE CHECKLIST
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900 leading-snug">
                선택은 단순하게,
                <br />
                확인은 꼼꼼하게.
              </h2>
              <p className="text-sm text-ink-700 leading-relaxed">
                제품을 알아볼 때 아래 네 가지 기준을 한눈에 점검하면 전문가와의 상담이 훨씬 명확해집니다.
              </p>
            </div>

            <div className="lg:col-span-8 overflow-x-auto border border-paper-300 rounded-xl bg-paper-100/50">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-paper-300 text-xs font-mono uppercase text-ink-700 bg-paper-200/70">
                    <th className="py-3.5 px-4 w-16">NO.</th>
                    <th className="py-3.5 px-4">점검 항목</th>
                    <th className="py-3.5 px-4">구체적 확인 기준</th>
                    <th className="py-3.5 px-4 text-right w-28">구분</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-paper-300 text-sm">
                  {CHECKLIST_ROWS.map((row) => (
                    <tr key={row.no} className="hover:bg-paper-200/40 transition-colors">
                      <td className="py-4 px-4 font-mono text-crimson-600 font-semibold tabular-nums">
                        {row.no}
                      </td>
                      <td className="py-4 px-4 font-bold text-ink-900 whitespace-nowrap">
                        {row.item}
                      </td>
                      <td className="py-4 px-4 text-ink-700 leading-relaxed">
                        {row.detail}
                      </td>
                      <td className="py-4 px-4 text-right font-semibold text-ink-900 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-amber-500" />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interlocked Insight (정보분석) & Sequential Guide (정보가이드) */}
      <section id="analysis" className="py-16 lg:py-24 bg-paper-200 border-b border-paper-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Information Analysis */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink-700">
                05—A · INSIGHT · 정보분석
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                제품명보다 중요한 판단 기준
              </h2>
              <p className="text-sm sm:text-base text-ink-700">
                검색 결과만 보고 서두르지 않도록 핵심 판단 기준 세 가지를 정리했습니다.
              </p>
            </div>

            <div className="divide-y divide-paper-300 border-y border-paper-300">
              {ANALYSIS_ITEMS.map((item) => (
                <article key={item.no} className="py-5 flex items-start gap-4">
                  <span className="font-mono text-sm font-semibold text-crimson-600 tabular-nums pt-0.5">
                    {item.no}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-lg text-ink-900">{item.title}</h3>
                    <p className="text-sm sm:text-base text-ink-700 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Step-by-Step Practical Guide */}
          <div id="guide" className="lg:col-span-6 bg-paper-50 border border-paper-300 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-crimson-600 font-semibold">
                05—B · PRACTICAL GUIDE · 정보가이드
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                처음이라면 이 순서대로 확인하세요
              </h2>
              <p className="text-sm text-ink-700">
                상담 전 세 단계를 순서대로 준비하면 필요한 질문을 빠짐없이 확인할 수 있습니다.
              </p>
            </div>

            <ol className="space-y-5">
              {GUIDE_ITEMS.map((step) => (
                <li
                  key={step.no}
                  className="flex items-start gap-4 p-4 rounded-lg bg-paper-100 border border-paper-300"
                >
                  <div className="w-9 h-9 rounded-md bg-ink-900 text-amber-400 font-mono text-sm font-bold flex items-center justify-center shrink-0 tabular-nums">
                    {step.no}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-base text-ink-900">{step.title}</h3>
                    <p className="text-sm text-ink-700 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-paper-300 text-xs text-ink-700">
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-ink-900" />
                복용약 목록 지참 시 더 정확한 안내 가능
              </span>
              <AppLink
                href="/vitality-care"
                className="inline-flex items-center gap-1 font-semibold text-ink-900 hover:text-crimson-600"
              >
                <span>생활 활력관리 64편 보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Men's Common Ground Archive (93 Stories) */}
      <section id="mens-story" className="py-16 lg:py-24 bg-paper-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-paper-300 pb-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink-700">
                07 · MEN&apos;S COMMON GROUND · 93 ARTICLES
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                중년남성활력 고민을 조용히 꺼내봅니다.
              </h2>
              <p className="text-sm sm:text-base text-ink-700 leading-relaxed">
                자신감, 과로, 골프 모임, 회식, 슈퍼푸드, 하체 운동 루틴까지 40~60대 남성을 위한 93편의
                공감형 건강 아카이브입니다.
              </p>
            </div>

            <div className="w-full lg:w-72 relative">
              <Search className="w-4 h-4 text-ink-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={storySearch}
                onChange={(e) => {
                  setStorySearch(e.target.value);
                  setVisibleCount(12);
                }}
                placeholder="키워드 검색 (예: 마늘, 골프, 수면)"
                aria-label="남성공감 글 검색"
                className="w-full bg-paper-50 border border-paper-300 rounded-md pl-10 pr-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-700/60 focus:border-ink-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Tabs (Clean underline style, zero pill spam) */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2 sm:gap-4 border-b border-paper-300 w-full sm:w-auto pb-1"
              role="tablist"
              aria-label="남성공감 주제 필터"
            >
              {STORY_CATEGORIES.map((category) => {
                const active = storyFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setStoryFilter(category);
                      setVisibleCount(12);
                    }}
                    className={`px-2 py-2 text-sm font-medium transition-colors border-b-2 -mb-[5px] whitespace-nowrap min-h-[40px] ${
                      active
                        ? "border-crimson-600 text-ink-900 font-bold"
                        : "border-transparent text-ink-700 hover:text-ink-900"
                    }`}
                  >
                    {category === "중장년 활력관리" ? "활력관리" : category}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-xs text-ink-700 tabular-nums">
              {storyFilter === "전체" ? "전체 글" : storyFilter} · {filteredStories.length}편
            </p>
          </div>

          {/* Story Archive Grid */}
          {displayedStories.length === 0 ? (
            <div className="py-12 text-center bg-paper-50 border border-paper-300 rounded-xl space-y-3">
              <p className="text-base font-medium text-ink-900">
                검색 조건에 맞는 글이 없습니다.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStoryFilter("전체");
                  setStorySearch("");
                }}
                className="text-sm font-semibold text-crimson-600 underline underline-offset-4"
              >
                전체 글 다시 보기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedStories.map((story) => {
                const index = mensStories.indexOf(story);
                const isRecommended = RECOMMENDED_INDEXES.includes(index);
                return (
                  <article
                    key={story.title}
                    className="bg-paper-50 border border-paper-300 rounded-xl overflow-hidden flex flex-col justify-between hover:border-ink-700 transition-colors group"
                  >
                    {story.category.includes("카마그라") ? (
                      <a
                        href={PURCHASE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="정력원 카마그라 구매 페이지 열기"
                        className="block border-b border-paper-300 hover:opacity-95 transition-opacity"
                      >
                        <StoryEditorialVisual category={story.category} />
                      </a>
                    ) : (
                      <div className="border-b border-paper-300">
                        <StoryEditorialVisual category={story.category} />
                      </div>
                    )}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono text-ink-700">
                          <span>
                            {story.category}
                            {isRecommended ? " · 추천" : ""}
                          </span>
                          <span className="tabular-nums">
                            NO.{String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-ink-900 leading-snug group-hover:text-crimson-600 transition-colors">
                          {story.title}
                        </h3>
                        <p className="text-sm text-ink-700 leading-relaxed line-clamp-2">
                          {story.excerpt}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-paper-300 flex items-center justify-between text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenStoryIdx(index);
                            setStoryFontScale(1);
                          }}
                          className="inline-flex items-center gap-1.5 text-ink-900 hover:text-crimson-600 min-h-[36px]"
                        >
                          <span>빠른 읽기</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <AppLink
                          href={storyPath(index)}
                          className="text-ink-700 hover:text-ink-900 underline underline-offset-4"
                        >
                          상세 페이지
                        </AppLink>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {filteredStories.length > visibleCount && (
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 12)}
                className="inline-flex items-center gap-2 bg-ink-900 hover:bg-ink-800 text-paper-50 font-semibold text-sm px-6 py-3 rounded-md transition-colors min-h-[44px]"
              >
                <span>
                  12편 더 보기 ({displayedStories.length} / {filteredStories.length})
                </span>
                <ChevronDown className="w-4 h-4 text-amber-400" />
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredStories.length)}
                className="inline-flex items-center gap-2 border border-paper-300 hover:border-ink-900 text-ink-900 font-medium text-sm px-5 py-3 rounded-md transition-colors min-h-[44px]"
              >
                <span>전체 목록 펼치기</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Story Reading Modal */}
      {openStory && openStoryIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="남성공감 글 읽기"
          onClick={() => setOpenStoryIdx(null)}
          className="fixed inset-0 z-50 bg-ink-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <article
            onClick={(e) => e.stopPropagation()}
            className="bg-paper-50 border border-paper-300 rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 space-y-5 relative shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-paper-300 pb-4">
              <span className="font-mono text-xs text-crimson-600 font-semibold">
                {openStory.category} · NO.{String(openStoryIdx + 1).padStart(2, "0")}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setStoryFontScale((v) => (v >= 1.3 ? 1 : Number((v + 0.12).toFixed(2))))
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium border border-paper-300 hover:bg-paper-200 px-3 py-1.5 rounded-md min-h-[36px]"
                >
                  <Type className="w-3.5 h-3.5" />
                  <span>{storyFontScale > 1 ? "글씨 조절" : "글씨 크게"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShareStory}
                  className="inline-flex items-center gap-1.5 text-xs font-medium border border-paper-300 hover:bg-paper-200 px-3 py-1.5 rounded-md min-h-[36px]"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>공유</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOpenStoryIdx(null)}
                  aria-label="글 닫기"
                  className="w-9 h-9 rounded-md border border-paper-300 flex items-center justify-center text-ink-900 hover:bg-paper-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900 leading-snug">
              {openStory.title}
            </h2>

            <p
              className="text-ink-800 leading-[1.85]"
              style={{ fontSize: `${storyFontScale}rem` }}
            >
              {openStory.body}
            </p>

            {/* Related Stories */}
            <div className="pt-4 border-t border-paper-300 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-widest text-ink-700">
                CONTINUE READING · 함께 읽을 글
              </h3>
              <div className="space-y-2">
                {mensStories
                  .map((item, idx) => ({ item, idx }))
                  .filter(
                    ({ item, idx }) =>
                      idx !== openStoryIdx &&
                      (item.category === openStory.category ||
                        item.category.split("·")[0] ===
                          openStory.category.split("·")[0])
                  )
                  .slice(0, 3)
                  .map(({ item, idx }) => (
                    <AppLink
                      key={item.title}
                      href={storyPath(idx)}
                      onClick={() => setOpenStoryIdx(null)}
                      className="flex items-center justify-between gap-3 p-3 rounded-lg bg-paper-100 border border-paper-300 hover:border-ink-900 text-sm"
                    >
                      <span className="font-medium text-ink-900 truncate">
                        {item.title}
                      </span>
                      <ArrowRight className="w-4 h-4 text-ink-700 shrink-0" />
                    </AppLink>
                  ))}
              </div>
            </div>

            <div className="pt-4 border-t border-paper-300 flex flex-wrap items-center justify-between gap-3">
              <AppLink
                href={storyPath(openStoryIdx)}
                onClick={() => setOpenStoryIdx(null)}
                className="inline-flex items-center gap-2 bg-ink-900 text-paper-50 text-sm font-semibold px-4 py-2.5 rounded-md hover:bg-ink-800"
              >
                <span>전체 상세 페이지 열기</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </AppLink>
              <span className="text-xs text-ink-700">
                중년활력 정력원 · 정보 제공 목적 콘텐츠
              </span>
            </div>
          </article>
        </div>
      )}

      {/* 8. Delivery / Return Transparency & Structured FAQ */}
      <section id="service" className="py-16 lg:py-24 bg-paper-50 border-t border-paper-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Delivery & Return */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink-700">
                06—A · ORDER &amp; RETURN
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                주문·배송·환불 과정을 투명하게 안내합니다.
              </h2>
              <p className="text-sm text-ink-700 leading-relaxed">
                중장년층 고객이 배송 절차와 환불 기준을 쉽게 확인할 수 있도록 핵심 기준만 정리했습니다.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <article className="p-6 rounded-xl bg-paper-100 border border-paper-300 space-y-4">
                  <span className="font-mono text-xs font-semibold text-crimson-600">
                    01 · 배송 안내
                  </span>
                  <h3 className="font-bold text-lg text-ink-900">안전한 비공개 밀봉 포장</h3>
                  <p className="text-sm text-ink-700 leading-relaxed">
                    주문 확인 후 영업일 기준으로 순차 발송됩니다. 외부에서 내용물이 드러나지 않도록
                    이중 완충 포장하며, 운송장 정보는 안내 채널을 통해 전달됩니다.
                  </p>
                  <div className="pt-3 border-t border-paper-300 flex justify-between text-xs">
                    <span className="font-semibold text-ink-900">배송 전 / 중</span>
                    <span className="text-ink-700">주소·운송장 실시간 대조 안내</span>
                  </div>
                </article>

                <article className="p-6 rounded-xl bg-paper-100 border border-paper-300 space-y-4">
                  <span className="font-mono text-xs font-semibold text-crimson-600">
                    02 · 환불 규정
                  </span>
                  <h3 className="font-bold text-lg text-ink-900">수령 후 파손·오배송 확인</h3>
                  <p className="text-sm text-ink-700 leading-relaxed">
                    상품 수령 전 취소와 배송 중 파손·오배송 문의는 안내 채널로 즉시 접수해 주세요.
                    개봉·훼손·사용 흔적이 있는 상품의 환불 기준은 실제 판매 정책을 우선 적용합니다.
                  </p>
                  <div className="pt-3 border-t border-paper-300 flex justify-between text-xs">
                    <span className="font-semibold text-ink-900">접수 시 준비</span>
                    <span className="text-ink-700">주문번호 및 포장 상태 사진</span>
                  </div>
                </article>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-paper-200/70 border border-paper-300 text-xs sm:text-sm text-ink-700">
                <Clock3 className="w-4 h-4 text-ink-900 shrink-0 mt-0.5" />
                <p>
                  실제 구매 시 해당 판매처의 사업자 정보, 배송비, 취소·반품 가능 기한을 최종 확인한 후 결정하세요.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div id="faq" className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 border-t border-paper-300">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink-700">
                06 · FAQ
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                자주 묻는 질문을
                <br />
                차분히 확인하세요.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-paper-300 border-y border-paper-300">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-2 min-h-[44px]"
                    >
                      <span className="flex items-center gap-3 font-bold text-base sm:text-lg text-ink-900">
                        <span className="font-mono text-sm text-crimson-600 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{item.q}</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-ink-700 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pt-2 pb-2 pl-8 text-sm sm:text-base text-ink-700 leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final Next Step CTA */}
      <section id="contact" className="py-16 bg-ink-900 text-paper-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber-400">
              NEXT STEP · CONSULT FIRST
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-paper-50">
              서두르기보다, 현재 상태에 맞는지 먼저 확인하세요.
            </h2>
            <p className="text-sm sm:text-base text-paper-300">
              제품 정보와 주의사항을 모두 살펴보셨다면 구매 안내 페이지에서 상세 조건을 확인할 수 있습니다.
            </p>
          </div>
          <a
            href={PURCHASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-500 text-ink-950 font-extrabold text-lg sm:text-xl px-8 py-4 rounded-md transition-colors shrink-0 min-h-[60px] shadow-lg"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>정력원 구매하기</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
