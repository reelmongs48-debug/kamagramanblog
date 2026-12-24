import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CircleAlert } from "lucide-react";
import { PURCHASE_URL } from "@/src/constants/site";
import { storyPath, vitalityStories, mensStories } from "@/src/data/stories";
import { StoryEditorialVisual } from "@/src/components/VisualAssets";
import { AppLink } from "@/src/components/RouterContext";
import { applyClientSeo } from "@/src/lib/clientSeo";

const VITALITY_TOPICS = [
  { key: "전체", label: "전체 64편" },
  { key: "천연 음식", label: "천연 음식" },
  { key: "영양제", label: "영양제" },
  { key: "운동", label: "하체 운동" },
  { key: "슈퍼푸드", label: "슈퍼푸드 10" },
  { key: "수면", label: "수면·회복" },
  { key: "생활습관", label: "생활습관" },
  { key: "카마그라 정보", label: "카마그라 정보" },
] as const;

export default function VitalityLanding() {
  const [selectedTopic, setSelectedTopic] = useState<string>("전체");

  const filteredStories = useMemo(() => {
    if (selectedTopic === "전체") return vitalityStories;
    return vitalityStories.filter((story) =>
      story.category.includes(selectedTopic)
    );
  }, [selectedTopic]);

  useEffect(() => {
    applyClientSeo("/vitality-care");
  }, []);

  return (
    <main className="bg-paper-100 text-ink-900">
      {/* Dark Ink Hero */}
      <section className="bg-ink-900 text-paper-50 py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <AppLink
              href="/"
              className="inline-flex items-center gap-2 text-sm text-amber-400 hover:text-paper-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>중년활력 정력원 홈</span>
            </AppLink>

            <p className="font-mono text-xs tracking-[0.2em] uppercase text-paper-300">
              MATURE VITALITY · JUNGNYEOKWON · 64 STORIES
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-paper-50">
              중년남성건강 활력은
              <br />
              <span className="text-amber-400">생활의 균형</span>에서 시작됩니다.
            </h1>

            <p className="text-base sm:text-lg text-paper-200 leading-relaxed max-w-2xl">
              음식·영양제·운동·수면·절주까지, 40~60대 남성이 자신의 생활 리듬을
              다시 살펴볼 수 있도록 64편의 정보 글을 모았습니다.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#vitality-stories"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-ink-950 font-bold text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors min-h-[46px]"
              >
                <span>64편 둘러보기</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <AppLink
                href="/#contact"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-amber-400 text-paper-50 font-medium text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors min-h-[46px]"
              >
                <span>상담 안내</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </AppLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-white/15 bg-ink-950 p-3 shadow-xl">
              <StoryEditorialVisual category="중장년 활력관리·슈퍼푸드" />
              <div className="pt-3 px-2 flex items-center justify-between text-xs text-paper-300 font-mono">
                <span>ARCHIVE SERIES</span>
                <span className="text-amber-400">64 PRACTICAL GUIDES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Intro Band */}
      <section className="bg-paper-200 border-b border-paper-300 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 space-y-1">
            <span className="font-mono text-xs text-crimson-600 font-semibold">
              01 · PRIORITY ORDER
            </span>
            <h2 className="font-serif text-2xl font-bold text-ink-900">
              먼저 나에게 맞는 관리의 순서를 찾으세요.
            </h2>
          </div>
          <p className="md:col-span-7 text-sm sm:text-base text-ink-700 leading-relaxed">
            활력 저하는 한 가지 원인으로만 설명되지 않을 수 있습니다. 식사와 움직임,
            수면과 음주, 현재 복용 중인 약을 함께 점검하고 필요한 경우 전문가와 상담하세요.
          </p>
        </div>
      </section>

      {/* Interactive 64-Article Index */}
      <section id="vitality-stories" className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-paper-300 pb-5">
            <div className="space-y-1">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink-700">
                64 PRACTICAL ARTICLES
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                오늘의 몸 상태에 맞춰 한 편씩 읽어보세요.
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-700 tabular-nums">
              표시 중: {filteredStories.length}편
            </span>
          </div>

          {/* Topic Filter Bar */}
          <div
            className="flex flex-wrap items-center gap-2 sm:gap-4 border-b border-paper-300 pb-1"
            role="tablist"
            aria-label="활력관리 주제 필터"
          >
            {VITALITY_TOPICS.map((topic) => {
              const active = selectedTopic === topic.key;
              return (
                <button
                  key={topic.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTopic(topic.key)}
                  className={`px-2 py-2 text-sm font-medium border-b-2 -mb-[5px] transition-colors whitespace-nowrap min-h-[40px] ${
                    active
                      ? "border-crimson-600 text-ink-900 font-bold"
                      : "border-transparent text-ink-700 hover:text-ink-900"
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map((story) => {
              const index = mensStories.indexOf(story);
              const topicId = story.category.includes("천연 음식")
                ? "vitality-topic-food"
                : story.category.includes("영양제")
                ? "vitality-topic-supplement"
                : story.category.includes("운동")
                ? "vitality-topic-exercise"
                : story.category.includes("슈퍼푸드")
                ? "vitality-topic-superfood"
                : undefined;

              return (
                <article
                  key={story.title}
                  id={topicId}
                  className="bg-paper-50 border border-paper-300 rounded-xl overflow-hidden flex flex-col justify-between hover:border-ink-900 transition-colors group"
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
                    <AppLink
                      href={storyPath(index)}
                      className="block border-b border-paper-300"
                    >
                      <StoryEditorialVisual category={story.category} />
                    </AppLink>
                  )}
                  <AppLink
                    href={storyPath(index)}
                    className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <span className="font-mono text-xs text-crimson-600 font-medium">
                        {story.category.replace("중장년 활력관리·", "")}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-ink-900 leading-snug group-hover:text-crimson-600 transition-colors">
                        {story.title}
                      </h3>
                      <p className="text-sm text-ink-700 leading-relaxed line-clamp-2">
                        {story.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-900 pt-3 border-t border-paper-300">
                      <span>상세 읽기</span>
                      <ArrowRight className="w-3.5 h-3.5 text-crimson-600" />
                    </span>
                  </AppLink>
                </article>
              );
            })}
          </div>

          {/* Safety Footer Note */}
          <div className="p-5 rounded-xl bg-paper-200 border border-paper-300 flex items-start gap-3 text-sm text-ink-700 leading-relaxed">
            <CircleAlert className="w-5 h-5 text-crimson-600 shrink-0 mt-0.5" />
            <p>
              <strong className="text-ink-900">정보 이용 안내:</strong> 이 페이지는 건강 정보
              제공 목적입니다. 음식이나 영양제가 의약품을 대신하거나 특정 효과를 보장하지
              않으며, 카마그라를 포함한 의약품 계열 제품은 개인의 건강 상태와 복용약을
              확인한 뒤 의사 또는 약사와 상담하세요.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
