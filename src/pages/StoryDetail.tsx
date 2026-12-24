import { useEffect } from "react";
import { ArrowLeft, ArrowRight, CircleAlert } from "lucide-react";
import { PURCHASE_URL } from "@/src/constants/site";
import {
  mensStories,
  staminaFoodGuide,
  staminaFoodSources,
  storyPath,
  superfoodNutrition,
} from "@/src/data/stories";
import {
  EDITORIAL_AUTHOR,
  EDITORIAL_NOTICE,
  STORY_EXPANSIONS,
  TOPIC_GUIDES,
  resolveTopicGuideKey,
} from "@/src/data/storyEnrichment";
import { StoryEditorialVisual } from "@/src/components/VisualAssets";
import { AppLink } from "@/src/components/RouterContext";
import { applyClientSeo } from "@/src/lib/clientSeo";

export default function StoryDetail({ idParam }: { idParam: string }) {
  const rawIndex = Number(idParam || "1") - 1;
  const index =
    Number.isFinite(rawIndex) && rawIndex >= 0 && rawIndex < mensStories.length
      ? rawIndex
      : 0;

  const story = mensStories[index];

  const related = mensStories
    .map((item, itemIndex) => ({ item, itemIndex }))
    .filter(
      ({ item, itemIndex }) =>
        itemIndex !== index &&
        (item.category === story.category ||
          item.category.split("·")[0] === story.category.split("·")[0])
    )
    .slice(0, 3);

  const nutrition = superfoodNutrition[story.title];
  const staminaGuide = staminaFoodGuide[story.title];
  const staminaSources = staminaFoodSources[story.title];
  const extraParagraph = STORY_EXPANSIONS[index + 1];
  const topicGuide = TOPIC_GUIDES[resolveTopicGuideKey(story.category)];

  useEffect(() => {
    applyClientSeo(storyPath(index));
  }, [index]);

  return (
    <main className="bg-paper-100 text-ink-900 py-10 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AppLink
            href="/#mens-story"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-700 hover:text-crimson-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>남성공감 목록으로 돌아가기</span>
          </AppLink>
          <span className="font-mono text-xs text-ink-700 tabular-nums">
            ARCHIVE NO.{String(index + 1).padStart(2, "0")} / {mensStories.length}
          </span>
        </div>

        <article className="bg-paper-50 border border-paper-300 rounded-xl overflow-hidden shadow-sm">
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

          <div className="p-6 sm:p-10 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-crimson-600 font-semibold">
                {story.category}
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-ink-900 leading-snug">
                {story.title}
              </h1>
              <p className="text-base sm:text-lg text-ink-700 leading-relaxed font-medium">
                {story.excerpt}
              </p>
            </div>

            <div className="h-px bg-paper-300" />

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-700 bg-paper-100 border border-paper-300 rounded-md px-3.5 py-2.5">
              <span>
                작성·정리: <strong className="text-ink-900">{EDITORIAL_AUTHOR}</strong>
              </span>
              <span className="text-paper-300 hidden sm:inline">|</span>
              <span>{EDITORIAL_NOTICE}</span>
            </div>

            <div className="space-y-4 text-base sm:text-[1.08rem] text-ink-900 leading-[1.9] max-w-prose">
              <p>정력원이 제안하는 {story.body}</p>
              {extraParagraph && <p>{extraParagraph}</p>}
            </div>

            {/* Topic-specific practical cautions */}
            <section
              className="pt-4 space-y-3"
              aria-labelledby="topic-cautions-title"
            >
              <div className="space-y-1">
                <span className="font-mono text-xs text-crimson-600 font-semibold uppercase tracking-widest">
                  PRACTICAL CHECKLIST
                </span>
                <h2
                  id="topic-cautions-title"
                  className="font-serif text-xl font-bold text-ink-900"
                >
                  {topicGuide.label}
                </h2>
              </div>
              <ul className="space-y-2.5 bg-paper-100/70 border border-paper-300 rounded-lg p-5 text-sm sm:text-[0.95rem] text-ink-800 leading-relaxed list-disc pl-9">
                {topicGuide.cautions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {/* Topic-specific FAQ */}
            <section
              className="pt-4 space-y-3"
              aria-labelledby="topic-faq-title"
            >
              <div className="space-y-1">
                <span className="font-mono text-xs text-ink-700 uppercase tracking-widest">
                  FREQUENTLY ASKED
                </span>
                <h2
                  id="topic-faq-title"
                  className="font-serif text-xl font-bold text-ink-900"
                >
                  자주 묻는 질문
                </h2>
              </div>
              <dl className="divide-y divide-paper-300 border border-paper-300 rounded-lg bg-paper-100/50">
                {topicGuide.faq.map((faqItem) => (
                  <div key={faqItem.q} className="p-4 sm:p-5 space-y-1.5">
                    <dt className="font-bold text-sm sm:text-base text-ink-900">
                      Q. {faqItem.q}
                    </dt>
                    <dd className="text-sm text-ink-700 leading-relaxed">
                      {faqItem.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Quick Superfood Nutrition Table */}
            {nutrition && (
              <section
                className="pt-4 space-y-4"
                aria-labelledby="nutrition-title"
              >
                <div className="space-y-1">
                  <span className="font-mono text-xs text-crimson-600 font-semibold uppercase tracking-widest">
                    QUICK NUTRITION GUIDE
                  </span>
                  <h2
                    id="nutrition-title"
                    className="font-serif text-xl font-bold text-ink-900"
                  >
                    한눈에 보는 영양 정보
                  </h2>
                </div>
                <div className="overflow-x-auto border border-paper-300 rounded-lg bg-paper-100/70">
                  <table className="w-full text-left border-collapse text-sm">
                    <caption className="sr-only">
                      {story.title}의 영양성분과 하루 섭취 참고량
                    </caption>
                    <thead>
                      <tr className="border-b border-paper-300 bg-paper-200 text-xs font-mono uppercase text-ink-700">
                        <th scope="col" className="py-3 px-4 w-36">
                          구분
                        </th>
                        <th scope="col" className="py-3 px-4">
                          참고 정보
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-paper-300">
                      <tr>
                        <th scope="row" className="py-3 px-4 font-semibold text-ink-900">
                          1회 참고량
                        </th>
                        <td className="py-3 px-4 text-ink-800">{nutrition.serving}</td>
                      </tr>
                      <tr>
                        <th scope="row" className="py-3 px-4 font-semibold text-ink-900">
                          주요 영양성분
                        </th>
                        <td className="py-3 px-4 text-ink-800">{nutrition.nutrients}</td>
                      </tr>
                      <tr>
                        <th scope="row" className="py-3 px-4 font-semibold text-ink-900">
                          하루 섭취 참고
                        </th>
                        <td className="py-3 px-4 text-ink-800">{nutrition.reference}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-ink-700 leading-relaxed">
                  개인의 연령·건강 상태·복용약에 따라 달라질 수 있는 일반적인 식단 참고
                  정보입니다. 질환 관리나 보충제 선택은 의료진 또는 영양 전문가와 상담하세요.
                </p>
              </section>
            )}

            {/* Stamina Food Guide Table */}
            {staminaGuide && (
              <section
                className="pt-4 space-y-4"
                aria-labelledby="stamina-food-title"
              >
                <div className="space-y-1">
                  <span className="font-mono text-xs text-crimson-600 font-semibold uppercase tracking-widest">
                    STAMINA FOOD GUIDE
                  </span>
                  <h2
                    id="stamina-food-title"
                    className="font-serif text-xl font-bold text-ink-900"
                  >
                    식탁에서 확인하는 남성 활력 음식
                  </h2>
                  <p className="text-sm text-ink-700">
                    특정 식품이 성기능이나 호르몬을 직접 개선한다고 보장할 수 없습니다.
                    균형 잡힌 식단의 참고표로 활용하세요.
                  </p>
                </div>
                <div className="overflow-x-auto border border-paper-300 rounded-lg bg-paper-100/70">
                  <table className="w-full text-left border-collapse text-sm">
                    <caption className="sr-only">
                      남성 스테미너 음식의 식품 구분과 섭취 팁
                    </caption>
                    <thead>
                      <tr className="border-b border-paper-300 bg-paper-200 text-xs font-mono uppercase text-ink-700">
                        <th scope="col" className="py-3 px-4">구분</th>
                        <th scope="col" className="py-3 px-4">대표 식품</th>
                        <th scope="col" className="py-3 px-4">주요 성분</th>
                        <th scope="col" className="py-3 px-4">섭취 팁</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-paper-300">
                      {staminaGuide.map((row) => (
                        <tr key={row.group}>
                          <th scope="row" className="py-3 px-4 font-semibold text-ink-900 whitespace-nowrap">
                            {row.group}
                          </th>
                          <td className="py-3 px-4 text-ink-800 whitespace-nowrap">
                            {row.foods}
                          </td>
                          <td className="py-3 px-4 text-ink-800">{row.nutrients}</td>
                          <td className="py-3 px-4 text-ink-700">{row.tip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-ink-700 leading-relaxed">
                  섭취량은 개인의 건강 상태·알레르기·복용약에 따라 달라질 수 있습니다.
                  굴·조개류 알레르기, 통풍·신장 질환, 식이 제한이 있다면 전문가와 확인하세요.
                </p>
              </section>
            )}

            {/* Verified Public Health & Academic References */}
            {(() => {
              const sourcesToShow = staminaSources ?? topicGuide.sources;
              if (!sourcesToShow || sourcesToShow.length === 0) return null;
              return (
                <section className="pt-4 space-y-3" aria-labelledby="sources-title">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-ink-700 uppercase tracking-widest">
                      SCIENTIFIC REFERENCES
                    </span>
                    <h2
                      id="sources-title"
                      className="font-serif text-xl font-bold text-ink-900"
                    >
                      참고 정보 및 공공 보건 근거
                    </h2>
                    <p className="text-sm text-ink-700">
                      아래의 공식 보건 기관 및 의약품 안전 자료를 바탕으로 일반적인 건강
                      원칙과 주의사항을 정리했습니다.
                    </p>
                  </div>
                  <ul className="divide-y divide-paper-300 border border-paper-300 rounded-lg bg-paper-100/60">
                    {sourcesToShow.map((source) => (
                      <li key={source.url}>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-ink-900 hover:text-crimson-600 transition-colors"
                        >
                          <span>{source.title}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })()}

            {/* Medical Caution Note */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-paper-200/80 border border-paper-300 text-xs sm:text-sm text-ink-700 leading-relaxed">
              <CircleAlert className="w-4 h-4 text-crimson-600 shrink-0 mt-0.5" />
              <span>
                이 글은 건강 정보 제공 목적의 콘텐츠입니다. 의약품 성분이 포함된 제품은 개인의
                건강 상태와 복용약에 따라 달라질 수 있으므로, 복용 전 의사 또는 약사와 상담하세요.
              </span>
            </div>

            {/* Product CTA for Vitality Stories */}
            {story.category.includes("중장년 활력관리") && (
              <div className="p-6 rounded-xl bg-ink-900 text-paper-50 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-amber-400 uppercase tracking-widest">
                    RELATED PRODUCT GUIDE
                  </span>
                  <h3 className="font-bold text-lg text-paper-50">
                    카마그라 제품 정보와 복용 전 체크
                  </h3>
                  <p className="text-sm text-paper-300">
                    제품 성분과 복용 전 확인사항을 먼저 살펴본 뒤, 궁금한 점은 상담으로 확인하세요.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <a
                    href={PURCHASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-ink-950 font-extrabold text-base sm:text-lg px-6 py-3.5 rounded-md transition-colors min-h-[50px]"
                  >
                    <span>정력원 제품 보기 · 구매하기</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Continue Reading */}
        {related.length > 0 && (
          <section className="space-y-4">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-ink-700">
                CONTINUE READING
              </p>
              <h2 className="font-serif text-2xl font-bold text-ink-900">
                이 주제의 다른 글
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map(({ item, itemIndex }) => (
                <AppLink
                  key={item.title}
                  href={storyPath(itemIndex)}
                  className="p-5 rounded-xl bg-paper-50 border border-paper-300 hover:border-ink-900 transition-colors flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <span className="font-mono text-xs text-crimson-600">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-sm text-ink-900 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-700">
                    <span>읽어보기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </AppLink>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
