export const SITE_NAME = "중년활력 정력원";
export const BRAND_SHORT = "정력원";
export const SITE_DOMAIN = "https://kamagraman.blog";
export const PURCHASE_URL = "https://bitmon02.shop/";
export const KAMAGRA_PROMO_IMAGE = "/assets/aistudio/_______________00e35ea9.png";
export const KAMAGRA_PROMO_WEBP = "/assets/images/kamagra-promo-880.webp";
export const KAMAGRA_PROMO_WEBP_SM = "/assets/images/kamagra-promo-640.webp";
export const STORY_UNIFIED_LOGO = "/assets/aistudio/____________ef571848.png";
export const STORY_LOGO_WEBP = "/assets/images/jungnyeokwon-logo-512.webp";
export const STORY_LOGO_WEBP_SM = "/assets/images/jungnyeokwon-logo-256.webp";

export const NAV_LINKS = [
  { label: "제품 안내", href: "/#product" },
  { label: "안전 정보", href: "/#safety" },
  { label: "정보가이드", href: "/#guide" },
  { label: "남성공감", href: "/#mens-story" },
  { label: "활력관리", href: "/vitality-care" },
] as const;

export const PRE_CHECK_ITEMS = [
  {
    no: "01",
    title: "성분과 제형",
    subtitle: "무엇이 들어 있는지",
    detail: "실데나필 100mg 등 주성분과 젤리·정제 제형 차이를 먼저 확인합니다.",
  },
  {
    no: "02",
    title: "복용 전 상담",
    subtitle: "현재 복용약과 건강 상태",
    detail: "심혈관 질환·혈압약·질산염 계열 약물 여부를 의료진에게 알립니다.",
  },
  {
    no: "03",
    title: "판매처 확인",
    subtitle: "출처와 보관 상태까지",
    detail: "포장 표기, 유통기한, 보관 환경, 상담 가능 여부를 함께 점검합니다.",
  },
] as const;

export type ProductVariantId =
  | "week-pack"
  | "seven-flavors"
  | "pineapple"
  | "tablet"
  | "blister-detail"
  | "box-package";

export interface GalleryItem {
  id: ProductVariantId;
  label: string;
  note: string;
  spec: string;
  dose: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "week-pack",
    label: "카마그라 오랄젤리 1주일팩",
    note: "박스와 7개입 파우치 표준 구성",
    spec: "5g × 7 sachets",
    dose: "Sildenafil 100mg",
  },
  {
    id: "seven-flavors",
    label: "7가지 플레이버 파우치 구성",
    note: "파인애플·오렌지·딸기·바나나 등 7종",
    spec: "물 없이 간편 섭취",
    dose: "Oral Jelly Form",
  },
  {
    id: "pineapple",
    label: "카마그라 파인애플 플레이버",
    note: "개별 밀봉 파우치와 제조 로트 표기",
    spec: "개별 낱개 포장",
    dose: "100mg / Sachet",
  },
  {
    id: "tablet",
    label: "카마그라 정제형 (100mg)",
    note: "필름코팅 정제 및 블리스터 포장",
    spec: "4 Tablets / Strip",
    dose: "Tablet Form",
  },
  {
    id: "blister-detail",
    label: "정품 확인 포인트 확대 보기",
    note: "제조번호·유통기한·홀로그램 인장 대조",
    spec: "Lot & Exp Check",
    dose: "Quality Inspection",
  },
  {
    id: "box-package",
    label: "외부 안심 포장 및 보관 기준",
    note: "직사광선을 피한 실온(15~30°C) 보관",
    spec: "Sealed Package",
    dose: "Storage Guide",
  },
];

export const SAFETY_ITEMS = [
  {
    no: "01",
    title: "심혈관 질환 이력",
    text: "협심증·심근경색 등 심혈관 질환 이력이 있거나 최근 관련 치료를 받고 있는 경우 반드시 사전 확인이 필요합니다.",
    accent: false,
  },
  {
    no: "02",
    title: "질산염 계열 약물",
    text: "니트로글리세린 등 질산염 계열 약물을 복용 중이라면 급격한 혈압 저하 위험이 있으므로 절대 병용하지 마세요.",
    accent: false,
  },
  {
    no: "03",
    title: "혈압·간·신장 상태",
    text: "고혈압·저혈압 치료 중이거나 간·신장 기능 저하가 있는 분은 용량 조절 및 복용 가능 여부 확인이 필수입니다.",
    accent: false,
  },
  {
    no: "04",
    title: "전문가에게 먼저 질문",
    text: "현재 복용 중인 처방전 또는 약 이름 목록을 준비해 의사·약사에게 먼저 질문한 뒤 선택하세요.",
    accent: true,
  },
] as const;

export const CHECKLIST_ROWS = [
  {
    no: "01",
    item: "주성분 및 함량",
    detail: "실데나필 100mg 포함 여부와 본인 상태에 맞는 적정 용량 확인",
    status: "필수 확인",
  },
  {
    no: "02",
    item: "제조·유통 정보",
    detail: "패키지 인쇄 선명도, 제조일자·유통기한, 정식 유통 출처 대조",
    status: "필수 확인",
  },
  {
    no: "03",
    item: "현재 복용약 대조",
    detail: "혈압약·전립선약(알파차단제)·질산염 제제와의 상호작용 점검",
    status: "전문가 상담",
  },
  {
    no: "04",
    item: "보관 환경 및 음주",
    detail: "15~30°C 서늘한 곳 보관 및 과음 직후 즉흥적 복용 회피",
    status: "생활 수칙",
  },
] as const;

export const ANALYSIS_ITEMS = [
  {
    no: "01",
    title: "성분부터 확인",
    text: "카마그라 관련 제품을 살펴볼 때는 제품명보다 먼저 주성분과 함량, 제형, 제조 정보를 확인해야 합니다. 같은 이름처럼 보여도 제형과 성분이 다를 수 있습니다.",
  },
  {
    no: "02",
    title: "복용 가능 여부",
    text: "현재 복용 중인 약과 기존 질환에 따라 주의점이 달라질 수 있습니다. 특히 심혈관 질환, 혈압 치료, 질산염 계열 약물 여부를 의료진에게 먼저 알려야 합니다.",
  },
  {
    no: "03",
    title: "구매 경로 점검",
    text: "출처가 불분명하거나 과도하게 저렴한 제품은 피하고, 포장·유통기한·보관 상태·상담 가능 여부를 함께 확인하세요. 정품 여부만으로 안전성이 보장되는 것은 아닙니다.",
  },
] as const;

export const GUIDE_ITEMS = [
  {
    no: "01",
    title: "현재 복용약을 적어두세요",
    text: "복용 중인 약 이름이나 처방전 사진을 미리 준비하면 상담 시 중요한 금기 정보를 빠뜨리지 않을 수 있습니다.",
  },
  {
    no: "02",
    title: "제품 사양과 성분을 대조하세요",
    text: "젤리형·정제형 각각의 포장 표기, 함량(100mg), 유통기한 및 주의사항을 차분히 비교하세요.",
  },
  {
    no: "03",
    title: "상담 후 결정하세요",
    text: "문의 과정에서 복용 가능 여부와 배송·환불 기준을 충분히 확인한 뒤 구매 여부를 결정하세요.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "카마그라는 어떤 제품인가요?",
    a: "카마그라는 실데나필 성분을 포함한 의약품 계열 제품으로 알려져 있습니다. 개인의 건강 상태와 복용 중인 약물에 따라 적합성이 달라질 수 있으므로, 구매나 복용 전 의사 또는 약사와 상담해야 합니다.",
  },
  {
    q: "복용 전 가장 먼저 확인할 것은 무엇인가요?",
    a: "현재 복용 중인 약, 심혈관 질환 이력, 혈압 상태, 간·신장 기능 등을 먼저 확인해야 합니다. 특히 질산염 계열 약물을 복용 중이라면 함께 사용해서는 안 되므로 전문가의 확인이 필요합니다.",
  },
  {
    q: "카마그라를 구매하기 전에 무엇을 살펴봐야 하나요?",
    a: "제품명과 성분, 제조·유통 정보, 판매처의 신뢰성, 상담 가능 여부를 차분히 확인하세요. 출처가 불분명하거나 지나치게 저렴한 제품은 피하고, 정품 여부와 보관 상태를 함께 점검하는 것이 좋습니다.",
  },
  {
    q: "상담과 주문 과정은 어떤 방식으로 진행되나요?",
    a: "구매 안내 링크 및 상담 채널을 통해 복용 전 유의사항과 배송·포장 기준을 확인할 수 있습니다. 이 페이지는 정보 제공용이며, 의학적 진단이나 처방을 대신하지 않습니다.",
  },
] as const;
