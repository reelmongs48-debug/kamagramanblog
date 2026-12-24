/* Style reminder: individual Men's Common Ground pages use the rounded editorial system, generous type, and trust-first health information tone. */
import { useEffect } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowRight, CircleAlert } from "lucide-react";
import { PURCHASE_URL } from "@/const";
import { mensStories, storyPath } from "./Home";
import { staminaFoodGuide, staminaFoodSources, superfoodNutrition } from "@/lib/vitalityStories";

function upsertMeta(name: string, content: string) {
  let node = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!node) { node = document.createElement("meta"); node.setAttribute("name", name); document.head.appendChild(node); }
  node.setAttribute("content", content);
}

function upsertProperty(property: string, content: string) {
  let node = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
  if (!node) { node = document.createElement("meta"); node.setAttribute("property", property); document.head.appendChild(node); }
  node.setAttribute("content", content);
}

export default function StoryDetail() {
  const [, params] = useRoute("/mens-common-ground/:id");
  const rawIndex = Number(params?.id || "1") - 1;
  const index = Number.isFinite(rawIndex) && rawIndex >= 0 && rawIndex < mensStories.length ? rawIndex : 0;
  const story = mensStories[index];
  const pageUrl = `https://powerman.best${storyPath(index)}`;
  const purchaseUrl = PURCHASE_URL;
  const description = `${story.excerpt} ${story.body.slice(0, 90)}…`;
  const related = mensStories.map((item, itemIndex) => ({ item, itemIndex })).filter(({ item, itemIndex }) => itemIndex !== index && (item.category === story.category || item.category.split("·")[0] === story.category.split("·")[0])).slice(0, 3);
  const nutrition = superfoodNutrition[story.title as keyof typeof superfoodNutrition];
  const staminaGuide = staminaFoodGuide[story.title as keyof typeof staminaFoodGuide];
  const staminaSources = staminaFoodSources[story.title as keyof typeof staminaFoodSources];

  useEffect(() => {
    const previousTitle = document.title;
    const title = `정력원 ${story.title.length > 18 ? story.title.slice(0, 16) + "..." : story.title} | 중년활력 정보 | 중년활력 정력원`;
    document.title = title;
    upsertMeta("description", description);
    upsertMeta("keywords", "정력원, 중년활력 정력원, 중년남성건강, 중년남성활력, 중년남성기력, 남성호르몬관리, 스테미너음식");
    upsertMeta("robots", "index,follow,max-image-preview:large");
    upsertProperty("og:title", title);
    upsertProperty("og:description", description);
    upsertProperty("og:url", pageUrl);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = pageUrl;
    const structured = { "@context": "https://schema.org", "@type": "Article", headline: story.title, description, inLanguage: "ko-KR", author: { "@type": "Organization", name: "중년활력 정력원" }, publisher: { "@type": "Organization", name: "중년활력 정력원", url: "https://powerman.best/" }, mainEntityOfPage: pageUrl, articleSection: story.category };
    let script = document.getElementById("story-structured-data") as HTMLScriptElement | null;
    if (!script) { script = document.createElement("script"); script.id = "story-structured-data"; script.type = "application/ld+json"; document.head.appendChild(script); }
    script.textContent = JSON.stringify(structured);
    return () => { document.title = previousTitle; };
  }, [story, description, pageUrl]);

  return <main className="story-detail-page"><div className="story-detail-shell"><Link href="/#mens-story" className="story-back"><ArrowLeft size={17} /> 남성공감으로 돌아가기</Link><article className="story-detail-article">{story.image && <div className="story-detail-image"><img src={story.image} alt={story.imageAlt || story.title} /></div>}<span className="story-detail-category">{story.category}</span><h1>{story.title}</h1><p className="story-detail-lede">{story.excerpt}</p><div className="story-detail-rule" /><p className="story-detail-body">정력원이 제안하는 {story.body}</p>{nutrition && <section className="nutrition-panel" aria-labelledby="nutrition-title"><div className="nutrition-panel-heading"><span className="eyebrow">QUICK NUTRITION GUIDE</span><h2 id="nutrition-title">한눈에 보는 영양 정보</h2></div><div className="nutrition-table-wrap"><table><caption className="sr-only">{story.title}의 영양성분과 하루 섭취 참고량</caption><thead><tr><th scope="col">구분</th><th scope="col">참고 정보</th></tr></thead><tbody><tr><th scope="row">1회 참고량</th><td>{nutrition.serving}</td></tr><tr><th scope="row">주요 영양성분</th><td>{nutrition.nutrients}</td></tr><tr><th scope="row">하루 섭취 참고</th><td>{nutrition.reference}</td></tr></tbody></table></div><p className="nutrition-disclaimer">개인의 연령·건강 상태·복용약에 따라 달라질 수 있는 일반적인 식단 참고 정보입니다. 질환 관리나 보충제 선택은 의료진 또는 영양 전문가와 상담하세요.</p></section>}{staminaGuide && <section className="nutrition-panel stamina-food-panel" aria-labelledby="stamina-food-title"><div className="nutrition-panel-heading"><span className="eyebrow">STAMINA FOOD GUIDE</span><h2 id="stamina-food-title">식탁에서 확인하는 남성 활력 음식</h2><p>특정 식품이 성기능이나 호르몬을 직접 개선한다고 보장할 수 없습니다. 균형 잡힌 식단의 참고표로 활용하세요.</p></div><div className="nutrition-table-wrap"><table><caption className="sr-only">남성 스테미너 음식의 식품 구분과 섭취 팁</caption><thead><tr><th scope="col">구분</th><th scope="col">대표 식품</th><th scope="col">주요 성분</th><th scope="col">섭취 팁</th></tr></thead><tbody>{staminaGuide.map((row) => <tr key={row.group}><th scope="row">{row.group}</th><td>{row.foods}</td><td>{row.nutrients}</td><td>{row.tip}</td></tr>)}</tbody></table></div><p className="nutrition-disclaimer">섭취량은 개인의 건강 상태·알레르기·복용약에 따라 달라질 수 있습니다. 굴·조개류 알레르기, 통풍·신장 질환, 식이 제한이 있다면 전문가와 확인하세요.</p></section>}{staminaSources && <section className="nutrition-panel sources-panel" aria-labelledby="sources-title"><div className="nutrition-panel-heading"><span className="eyebrow">SCIENTIFIC REFERENCES</span><h2 id="sources-title">참고 정보 및 학술 근거</h2><p>위 내용은 아래의 공식 보건 기관 및 연구 자료를 바탕으로 중장년 남성 식단의 일반적인 원칙을 정리한 것입니다. 특정 식품의 효능은 연구 단계나 개인차에 따라 다를 수 있습니다.</p></div><ul className="sources-list">{staminaSources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer"><strong>{source.title}</strong><ArrowRight size={14} /></a></li>)}</ul></section>}<div className="story-detail-note"><CircleAlert size={18} /><span>이 글은 건강 정보 제공 목적의 콘텐츠입니다. 의약품 성분이 포함된 제품은 개인의 건강 상태와 복용약에 따라 달라질 수 있으므로, 복용 전 의사 또는 약사와 상담하세요.</span></div>{story.category.includes("중장년 활력관리") && <div className="story-product-cta"><div><span>RELATED PRODUCT GUIDE</span><strong>카마그라 제품 정보와 복용 전 체크</strong><p>제품 성분과 복용 전 확인사항을 먼저 살펴본 뒤, 궁금한 점은 상담으로 확인하세요.</p></div><div><a href={purchaseUrl} target="_blank" rel="noopener noreferrer">제품 정보 보기 <ArrowRight size={16} /></a><a href={purchaseUrl} target="_blank" rel="noopener noreferrer">상담하기 <ArrowRight size={16} /></a></div></div>}</article>{related.length > 0 && <section className="story-detail-related"><p className="eyebrow">CONTINUE READING</p><h2>이 주제의 다른 글</h2><div>{related.map(({ item, itemIndex }) => <Link href={storyPath(itemIndex)} key={item.title}><span>{item.category}</span><strong>{item.title}</strong><ArrowRight size={16} /></Link>)}</div></section>}</div></main>;
}
