import fs from 'fs';
import path from 'path';

// This is a simplified version of the data for script purposes
// In a real scenario, we'd import the actual data, but for a static build script, 
// we'll just generate the URLs based on the known count (88 stories).

const DOMAIN = 'https://powerman.best';
const TOTAL_STORIES = 93;

// 1. Generate sitemap.xml
let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${DOMAIN}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${DOMAIN}/vitality-care</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;

for (let i = 1; i <= TOTAL_STORIES; i++) {
  sitemap += `
  <url>
    <loc>${DOMAIN}/mens-common-ground/${i}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
}

sitemap += '\n</urlset>';

fs.writeFileSync('./client/public/sitemap.xml', sitemap);
console.log('sitemap.xml generated successfully.');

// 2. Generate feed.xml (RSS 2.0)
let rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>정력원 · 중년활력 정력원</title>
  <link>${DOMAIN}</link>
  <description>4060 남성건강·활력·기력 증진을 위한 정보 가이드</description>
  <language>ko-KR</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
  <atom:link href="${DOMAIN}/feed.xml" rel="self" type="application/rss+xml" />`;

// We'll just add the latest few items for the feed
// For a static site, we'll manually define the top 10 most relevant ones
const feedItems = [
  { id: 88, title: "남성 스테미너 음식, 식탁에서 시작하는 활력 관리", desc: "마늘·부추부터 굴·연어·토마토까지, 중년 식단에서 확인할 영양 포인트." },
  { id: 87, title: "햄스트링 스트레칭과 하체 활력 관리의 순서", desc: "운동 전 준비와 운동 후 회복을 나눠 안전하게 실천하는 법." },
  { id: 86, title: "허벅지 뒷근육과 지구력, 무리하지 않는 강화법", desc: "스테미너를 서두르기보다 하체 근력과 회복 리듬부터 점검하기." },
  { id: 85, title: "중년 햄스트링을 깨우는 10분 루틴", desc: "허벅지 뒤쪽의 움직임을 되찾고 하루 활동성을 차분하게 높이는 방법." },
  { id: 84, title: "토마토와 리코펜을 꾸준히 먹는 방법", desc: "전립선 건강 키워드를 과장 없이 식단에 적용하기." },
  { id: 83, title: "퀴노아로 단백질과 식이섬유를 보완하기", desc: "완전 단백질이라는 표현보다 한 끼의 균형에 집중하기." },
  { id: 82, title: "버섯의 비타민D와 면역 정보 읽기", desc: "종류와 조리법에 따라 달라지는 영양 정보를 확인하기." },
  { id: 81, title: "고구마를 활력 식단에 넣을 때의 기준", desc: "베타카로틴과 식이섬유를 챙기되 양과 조리법도 보기." },
  { id: 80, title: "시금치와 철분, 함께 먹는 식사 조합", desc: "철분·엽산을 식단 전체에서 균형 있게 챙기는 방법." },
  { id: 79, title: "녹차 카테킨을 음료로 마실 때의 주의점", desc: "항산화 키워드보다 카페인과 섭취 상황을 먼저 확인하기." }
];

feedItems.forEach(item => {
  rss += `
  <item>
    <title>${item.title}</title>
    <link>${DOMAIN}/mens-common-ground/${item.id}</link>
    <guid isPermaLink="true">${DOMAIN}/mens-common-ground/${item.id}</guid>
    <description>${item.desc}</description>
    <pubDate>${new Date().toUTCString()}</pubDate>
  </item>`;
});

rss += '\n</channel>\n</rss>';

fs.writeFileSync('./client/public/feed.xml', rss);
console.log('feed.xml generated successfully.');
