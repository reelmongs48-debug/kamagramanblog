/* Style reminder: vitality landing pages use large rounded imagery, decisive mature-reader typography, and a calm information-first commerce path. */
import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, CircleAlert } from "lucide-react";
import { mensStories, storyPath } from "./Home";

export default function VitalityLanding() {
  const stories = mensStories.filter((story) => story.category.includes("중장년 활력관리"));
  useEffect(() => {
    const previous = document.title;
    document.title = "정력원 활력관리: 4060 남성 음식·영양제·운동 정보 | 중년활력 정력원";
    const description = "중년 남성 건강과 활력을 위한 슈퍼푸드, 천연 음식, 영양제 정보 및 하체 운동 방법을 안내합니다. 64편의 활력관리 정보를 확인하세요.";
    let keywords = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null;
    if (!keywords) { keywords = document.createElement("meta"); keywords.name = "keywords"; document.head.appendChild(keywords); }
    keywords.content = "정력원, 중년활력 정력원, 중년남성건강, 중년남성활력, 중년남성기력, 남성호르몬관리, 스테미너음식";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) { meta = document.createElement("meta"); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = description;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = "https://powerman.best/vitality-care";
    const structured = { "@context": "https://schema.org", "@type": "CollectionPage", name: "중장년 활력관리", description, url: canonical.href, inLanguage: "ko-KR", isPartOf: { "@type": "WebSite", name: "중년활력 정력원", url: "https://powerman.best/" }, mainEntity: { "@type": "ItemList", numberOfItems: stories.length, itemListElement: stories.slice(0, 12).map((story, index) => ({ "@type": "ListItem", position: index + 1, name: story.title, url: `https://powerman.best${storyPath(mensStories.indexOf(story))}` })) } };
    let script = document.getElementById("vitality-structured-data") as HTMLScriptElement | null;
    if (!script) { script = document.createElement("script"); script.id = "vitality-structured-data"; script.type = "application/ld+json"; document.head.appendChild(script); }
    script.textContent = JSON.stringify(structured);
    const faqStructured = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [ { "@type": "Question", "name": "중년 남성 활력 관리에 좋은 음식은 무엇인가요?", "acceptedAnswer": { "@type": "Answer", "text": "마늘, 부추, 토마토, 복분자, 장어 등이 대표적입니다. 특히 알리신과 라이코펜 성분은 혈행 개선과 전립선 건강에 도움을 줄 수 있습니다." } }, { "@type": "Question", "name": "4060 남성에게 추천되는 운동 루틴은?", "acceptedAnswer": { "@type": "Answer", "text": "허벅지와 하체 근육을 강화하는 스쿼트와 혈행 개선을 돕는 유산소 운동(빠른 걷기, 달리기)을 주 3회 이상 병행하는 것이 효과적입니다." } } ] };
    let faqScript = document.getElementById("vitality-faq-structured-data") as HTMLScriptElement | null;
    if (!faqScript) { faqScript = document.createElement("script"); faqScript.id = "vitality-faq-structured-data"; faqScript.type = "application/ld+json"; document.head.appendChild(faqScript); }
    faqScript.textContent = JSON.stringify(faqStructured);
    return () => { document.title = previous; };
  }, [stories]);

  return <main className="vitality-page"><div className="vitality-hero"><div className="vitality-hero-inner"><Link href="/" className="story-back"><ArrowLeft size={17} /> 중년활력 정력원 홈</Link><p className="eyebrow">MATURE VITALITY · JUNGNYEOKWON · 64 STORIES</p><h1>중년남성건강 활력은<br /><em>생활의 균형</em>에서 시작됩니다.</h1><p>음식·영양제·운동·수면·절주까지, 40~60대 남성이 자신의 리듬을 다시 살펴볼 수 있도록 64편의 정보 글을 모았습니다.</p><div className="vitality-hero-actions"><a href="#vitality-stories" className="primary-button">64편 둘러보기 <ArrowRight size={18} /></a><a href="/#contact" className="text-button">상담 안내 <ArrowRight size={16} /></a></div><nav className="vitality-quick-links" aria-label="활력관리 인기 주제 바로가기"><span>빠른 주제</span><a href="#vitality-topic-food">천연 음식 <ArrowRight size={15} /></a><a href="#vitality-topic-supplement">영양제 <ArrowRight size={15} /></a><a href="#vitality-topic-exercise">운동 <ArrowRight size={15} /></a><a href="#vitality-topic-superfood">슈퍼푸드 <ArrowRight size={15} /></a></nav></div><div className="vitality-hero-image"><img src={stories[0]?.image} alt={stories[0]?.imageAlt} /></div></div><section className="vitality-intro"><div><span className="section-index">01</span><h2>먼저 나에게 맞는<br /><em>관리의 순서</em>를 찾으세요.</h2></div><p>활력 저하는 한 가지 원인으로만 설명되지 않을 수 있습니다. 식사와 움직임, 수면과 음주, 현재 복용 중인 약을 함께 점검하고 필요한 경우 전문가와 상담하세요.</p></section><section id="vitality-stories" className="vitality-story-section"><div className="vitality-section-heading"><p className="eyebrow">64 PRACTICAL ARTICLES</p><h2>오늘의 몸 상태에 맞춰<br /><em>한 편씩 읽어보세요.</em></h2></div><div className="vitality-grid">{stories.map((story) => { const index = mensStories.indexOf(story); const topicId = story.category.includes("천연 음식") ? "vitality-topic-food" : story.category.includes("영양제") ? "vitality-topic-supplement" : story.category.includes("운동") ? "vitality-topic-exercise" : story.category.includes("슈퍼푸드") ? "vitality-topic-superfood" : undefined; return <Link className="vitality-card" href={storyPath(index)} id={topicId} key={story.title}><div className="vitality-card-image"><img src={story.image} alt={story.imageAlt} loading="lazy" /></div><div className="vitality-card-copy"><span>{story.category.replace("중장년 활력관리·", "")}</span><h3>{story.title}</h3><p>{story.excerpt}</p><b>상세 읽기 <ArrowRight size={16} /></b></div></Link>; })}</div></section><section className="vitality-safety"><CircleAlert size={20} /><p><strong>정보 이용 안내</strong> 이 페이지는 건강 정보 제공 목적입니다. 음식이나 영양제가 의약품을 대신하거나 특정 효과를 보장하지 않으며, 카마그라를 포함한 의약품 계열 제품은 개인의 건강 상태와 복용약을 확인한 뒤 의사 또는 약사와 상담하세요.</p></section></main>;
}
