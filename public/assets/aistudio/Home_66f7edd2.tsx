import { useState, useEffect } from "react";
import { vitalityStories } from "@/lib/vitalityStories";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  CircleAlert,
  Clock3,
  FileCheck2,
  Menu,
  ShoppingCart,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PURCHASE_URL } from "@/const";

const heroImage = "/manus-storage/kamagra-hero-new_a36b4ff3.webp";
const detailImage = "/manus-storage/kamagra-care-real-detail_8c52bb66.png";
const logoImage = "/manus-storage/kamagra-care-mark_35702032.png";
const purchaseUrl = PURCHASE_URL;
const jungnyeokwonLogo = "/manus-storage/bulkkunman-red-logo_e81a17f6.png";

const galleryItems = [
  { src: "/manus-storage/kamagra-care-real-hero_9396c712.png", label: "카마그라 오랄젤리 1주일팩", note: "박스와 파우치 구성" },
  { src: "/manus-storage/kamagra-care-real-detail_8c52bb66.png", label: "카마그라 오랄젤리 구성", note: "7가지 맛 파우치" },
  { src: "/manus-storage/kamagra-care-real-pack_29e26f01.png", label: "카마그라 파인애플 플레이버", note: "제품 패키지와 낱개 파우치" },
  { src: "/manus-storage/kamagra-care-tablet_b23d9f39.png", label: "카마그라 정제형", note: "정제형 제품 이미지" },
  { src: "/manus-storage/kamagra-care-photo-2_11f1f9d7.jpg", label: "제품 실물 이미지", note: "사용자 제공 제품 사진" },
  { src: "/manus-storage/kamagra-care-photo-3_2b38ec61.jpg", label: "제품 패키지 이미지", note: "사용자 제공 제품 사진" },
];

const analysisItems = [
  { title: "성분부터 확인", text: "카마그라 관련 제품을 살펴볼 때는 제품명보다 먼저 주성분과 함량, 제형, 제조 정보를 확인해야 합니다. 같은 이름처럼 보여도 제형과 성분이 다를 수 있습니다." },
  { title: "복용 가능 여부", text: "현재 복용 중인 약과 기존 질환에 따라 주의점이 달라질 수 있습니다. 특히 심혈관 질환, 혈압 치료, 질산염 계열 약물 여부를 의료진에게 먼저 알려야 합니다." },
  { title: "구매 경로 점검", text: "출처가 불분명하거나 과도하게 저렴한 제품은 피하고, 포장·유통기한·보관 상태·상담 가능 여부를 함께 확인하세요. 정품 여부만으로 안전성이 보장되는 것은 아닙니다." },
];

const guideItems = [
  { no: "01", title: "현재 복용약을 적어두세요", text: "약 이름이나 처방전 사진을 준비하면 상담 시 중요한 정보를 빠뜨리지 않을 수 있습니다." },
  { no: "02", title: "제품 사진과 성분을 대조하세요", text: "제공된 제품 사진을 확대해 포장 표기와 실제 안내 내용을 차분히 비교하세요." },
  { no: "03", title: "상담 후 결정하세요", text: "문의 과정에서 복용 가능 여부와 배송·환불 기준을 확인한 뒤 구매 여부를 결정하세요." },
];

export type Story = { title: string; category: string; excerpt: string; body: string; image?: string; imageAlt?: string };

export const mensStories: Story[] = [
  { title: "예전 같지 않은 자신감, 나만 그런 걸까", category: "자신감", excerpt: "말로 꺼내기 어렵지만 마음속에 오래 남는 변화에 대하여.", body: "나이가 들수록 자신감은 어느 날 갑자기 사라지는 것이 아니라 여러 작은 순간 속에서 흔들립니다. 예전에는 자연스럽던 일이 신경 쓰이고, 괜찮은 척하는 시간이 길어지기도 하지요. 중요한 건 혼자 결론을 내리지 않는 것입니다. 생활 리듬과 건강 상태를 돌아보고, 필요하다면 전문가에게 편하게 상담하는 것부터 시작할 수 있습니다." },
  { title: "바쁜 하루 끝에 남는 건 피로뿐일 때", category: "과로", excerpt: "책임은 늘었는데 회복하는 시간은 줄어든 우리들의 하루.", body: "일이 끝났다고 몸이 바로 쉬는 것은 아닙니다. 머릿속에는 내일 할 일이 남아 있고, 집에 돌아와서도 가족과 챙길 일이 이어집니다. 피로가 반복된다면 무조건 참기보다 수면, 식사, 음주 습관을 먼저 점검해 보세요. 오래 지속되는 피로는 생활 습관만의 문제가 아닐 수 있어 의료진과 상의하는 것이 안전합니다." },
  { title: "골프 약속 전날, 괜히 마음이 복잡해질 때", category: "골프 모임", excerpt: "즐거운 약속일수록 컨디션과 마음가짐을 함께 챙기게 됩니다.", body: "골프는 운동이면서 관계의 자리입니다. 좋은 스코어도 중요하지만, 동료들과 편하게 웃을 수 있는 컨디션이 더 오래 기억됩니다. 전날 무리한 음주를 줄이고 충분히 쉬며, 평소와 다른 보충제나 의약품은 즉흥적으로 선택하지 않는 것이 좋습니다." },
  { title: "회식 자리에서 예전만큼 버티지 못할 때", category: "술자리·회식", excerpt: "잔을 거절하는 용기와 다음 날을 지키는 선택.", body: "예전에는 2차, 3차까지 자연스러웠지만 지금은 다음 날 일정과 몸 상태가 먼저 떠오릅니다. 술의 양을 줄이는 것은 분위기를 깨는 일이 아니라 나를 관리하는 방식입니다. 특히 의약품 성분이 포함된 제품을 복용 중이라면 음주와의 상호작용 가능성을 반드시 확인하고 전문가에게 문의하세요." },
  { title: "아침부터 에너지가 바닥난 느낌", category: "에너지", excerpt: "잠을 잔 것 같은데도 개운하지 않은 날들의 공통점.", body: "아침의 무거움은 수면 시간만으로 설명되지 않을 수 있습니다. 늦은 야식, 잦은 음주, 코골이, 스트레스, 운동 부족이 함께 영향을 줄 수 있습니다. 먼저 기상 시간과 취침 시간을 일정하게 맞추고, 몇 주 동안 변화를 기록해 보세요. 개선되지 않거나 일상에 지장이 크면 검진과 상담을 권합니다." },
  { title: "괜찮다는 말을 너무 자주 하는 사람에게", category: "자신감", excerpt: "감정을 숨기는 습관이 몸의 신호까지 가릴 수 있습니다.", body: "가족에게도 친구에게도 괜찮다고 말하는 데 익숙해지면, 정작 내가 무엇을 힘들어하는지 알아차리기 어려워집니다. 건강 문제는 체면의 문제가 아니라 관리의 영역입니다. 신뢰할 수 있는 사람이나 전문가에게 현재의 변화를 정확하게 설명해 보세요." },
  { title: "일이 많을수록 기본을 놓치게 된다", category: "과로", excerpt: "업무 능력보다 먼저 지켜야 할 것은 회복할 시간입니다.", body: "과로가 길어지면 식사를 건너뛰고, 운동을 미루고, 잠을 줄이는 일이 당연해집니다. 그러나 몸의 회복을 계속 미루면 작은 불편이 큰 부담으로 돌아올 수 있습니다. 하루에 20분이라도 걷고, 물과 식사를 챙기며, 건강 신호를 기록하는 것부터 다시 시작해 보세요." },
  { title: "첫 티샷보다 중요한 골프 모임의 준비", category: "골프 모임", excerpt: "스코어카드에 적히지 않는 준비가 모임의 여유를 만듭니다.", body: "라운딩 전에는 장비만 챙길 것이 아니라 컨디션도 살펴야 합니다. 과음과 수면 부족은 집중력과 균형감에 영향을 줄 수 있습니다. 평소 복용하는 약이 있다면 일정과 복용 지침을 임의로 바꾸지 말고 의료진에게 확인하세요." },
  { title: "회식 후 집에 돌아와 생각이 많아지는 밤", category: "술자리·회식", excerpt: "사람들과 함께 있었지만 마음은 혼자였던 날의 기록.", body: "회식은 관계를 유지하는 자리이지만, 때로는 말하지 못한 고민을 더 선명하게 만들기도 합니다. 그날의 피로와 감정을 술로만 넘기지 말고, 다음 날 가벼운 산책이나 충분한 수면으로 회복해 보세요. 반복되는 우울감이나 불안은 가까운 의료기관에 상담을 요청하는 것이 좋습니다." },
  { title: "예전 사진 속 나와 지금의 나 사이", category: "자신감", excerpt: "변화를 인정하는 것이 다시 나를 돌보는 첫 단계일 수 있습니다.", body: "젊었을 때의 나와 현재의 나를 비교하면 누구나 아쉬움이 생깁니다. 하지만 건강 관리는 과거를 되돌리는 일이 아니라 앞으로의 시간을 편하게 만드는 일입니다. 무리한 선택보다 지금의 건강 상태에 맞는 작은 관리와 정확한 상담이 더 현실적인 출발점입니다." },
  { title: "휴일에도 쉬지 못하는 사람의 몸", category: "과로", excerpt: "몸은 멈췄는데 머리는 계속 일하는 주말.", body: "휴일에 누워 있어도 업무 생각이 이어진다면 진짜 휴식이 필요하다는 신호일 수 있습니다. 휴대폰 알림을 줄이고, 가벼운 활동과 햇볕을 의도적으로 넣어 보세요. 피로가 누적될수록 새로운 건강 제품을 여러 개 동시에 시작하기보다 원인을 확인하는 것이 우선입니다." },
  { title: "동반자에게 말하지 못한 작은 걱정", category: "자신감", excerpt: "가까운 사이일수록 어려운 이야기를 꺼내는 연습.", body: "부부나 파트너 사이에서도 건강과 성적 자신감에 관한 이야기는 쉽지 않습니다. 문제를 숨기는 대신 ‘요즘 이런 변화가 있어 걱정된다’처럼 자신의 상태를 설명하는 방식으로 시작해 보세요. 서로를 탓하지 않고 필요한 상담을 함께 찾는 것이 관계에도 도움이 됩니다." },
  { title: "골프 후 회복이 예전보다 오래 걸릴 때", category: "골프 모임", excerpt: "운동을 즐기기 위해서는 회복도 일정에 넣어야 합니다.", body: "라운딩 다음 날까지 근육통과 피로가 남는 것은 나이가 들며 흔히 느낄 수 있는 변화입니다. 수분 섭취와 가벼운 스트레칭, 충분한 수면을 우선하세요. 통증이 심하거나 흉통·호흡곤란 같은 증상이 있으면 운동을 중단하고 즉시 의료 도움을 받아야 합니다." },
  { title: "술자리가 잦아질수록 필요한 자기 기준", category: "술자리·회식", excerpt: "분위기에 맞추는 것과 내 한계를 아는 것은 다릅니다.", body: "회식이 잦은 시기에는 ‘오늘은 여기까지’라는 기준을 미리 정하는 것이 도움이 됩니다. 음주량을 줄이고 물을 함께 마시며, 약물과 술을 함께 복용하지 않도록 주의하세요. 현재 복용 중인 의약품이 있다면 약사에게 음주 가능 여부를 확인하는 것이 안전합니다." },
  { title: "주말에만 겨우 되찾는 활력", category: "에너지", excerpt: "평일의 나를 버텨내느라 주말의 나까지 지치지 않도록.", body: "주말에 몰아서 자고 쉬는 방식은 잠깐 도움이 될 수 있지만 평일의 피로 원인을 해결하지는 못합니다. 일정한 수면과 식사, 가벼운 운동을 평일에도 나누어 실천해 보세요. 에너지 저하가 오래 이어진다면 단순한 피곤함으로 단정하지 말고 건강 상태를 확인하세요." },
  { title: "내 몸의 신호를 검색만으로 판단할 때", category: "정보 가이드", excerpt: "정보는 많지만 내 상황에 맞는 답은 따로 있을 수 있습니다.", body: "온라인 정보는 방향을 잡는 데 도움이 되지만 개인의 병력과 복용약까지 반영하지는 못합니다. 여러 글을 읽고 스스로 결론을 내리기보다 현재 복용약과 증상을 정리해 의료진에게 질문하세요. 특히 의약품 성분이 포함된 제품은 온라인 정보만으로 복용을 결정하지 않는 것이 원칙입니다." },
  { title: "갑자기 떨어진 집중력과 활력", category: "에너지", excerpt: "나이 탓이라고 넘기기 전에 생활의 변화를 살펴보기.", body: "집중력과 활력이 함께 떨어질 때는 수면, 스트레스, 음주, 운동, 복용약 변화가 있었는지 돌아보는 것이 좋습니다. 증상이 갑작스럽거나 지속되고 업무와 일상에 영향을 준다면 의료진과 상담하세요. 원인을 확인하는 과정 자체가 회복의 시작입니다." },
  { title: "건강을 챙긴다는 말이 어색한 중년 남성에게", category: "정보 가이드", excerpt: "관리라는 말 대신, 앞으로의 약속이라고 생각해 보기.", body: "건강을 챙기는 일은 약해졌다는 뜻이 아닙니다. 앞으로 가족과 친구를 만나고, 좋아하는 일을 오래 하기 위한 준비입니다. 작은 기록과 정기적인 검진, 필요한 상담을 생활의 일부로 만들어 보세요." },
  { title: "오늘의 컨디션을 숫자로만 평가하지 않기", category: "자신감", excerpt: "성공과 실패 사이에도 충분히 괜찮은 하루가 있습니다.", body: "몸의 상태를 하나의 결과나 숫자로만 판단하면 자신감이 더 쉽게 흔들립니다. 수면의 질, 마음의 여유, 관계에서의 편안함도 중요한 건강의 일부입니다. 자신을 평가하기보다 관찰하고, 불편한 변화가 있으면 도움을 요청하세요." },
  { title: "다음 달 모임을 위해 지금 할 수 있는 것", category: "정보 가이드", excerpt: "큰 결심보다 계속할 수 있는 생활 습관 하나.", body: "다음 모임에서 더 편안한 나를 만나고 싶다면 오늘부터 수면 시간을 조금 앞당기고, 음주 횟수를 줄이고, 짧게라도 움직여 보세요. 제품을 선택할 때도 광고 문구보다 성분·주의사항·상담 가능 여부를 먼저 확인하는 습관이 중요합니다." },
  { title: "라운딩 후에도 남는 피로, 나이 탓만은 아닙니다", category: "골프·활력", excerpt: "18홀을 즐긴 뒤 회복까지 생각하는 중년 골퍼의 컨디션 관리.", body: "라운딩이 끝난 뒤 몸이 무겁고 다음 날까지 피로가 이어지면 수면, 수분 섭취, 전날 음주, 운동량을 함께 돌아볼 필요가 있습니다. 활력이 떨어졌다고 바로 특정 제품을 선택하기보다 생활 패턴과 건강 상태를 먼저 점검하세요. 카마그라처럼 의약품 성분을 포함할 수 있는 제품은 골프나 회식 전후의 즉흥적인 복용을 피하고, 현재 복용약과 건강 상태를 의료진에게 확인해야 합니다." },
  { title: "골프 모임에서 자신감이 흔들리는 순간", category: "골프·자신감", excerpt: "스코어와 컨디션, 그리고 말하기 어려운 고민 사이에서.", body: "동료들과의 라운딩은 즐겁지만 몸의 변화를 의식하게 되는 자리이기도 합니다. 자신감 저하는 단순히 나이의 문제가 아니라 스트레스, 피로, 관계의 부담이 겹쳐 나타날 수 있습니다. 카마그라 관련 정보를 찾을 때도 광고의 약속보다 성분·주의사항·상담 가능 여부를 먼저 살펴보고, 복용 여부는 전문가와 상의해 결정하는 것이 안전합니다." },
  { title: "티오프 전날의 회식, 다음 날 활력까지 생각한다면", category: "골프·회식", excerpt: "좋은 모임을 위해 음주와 휴식의 균형을 준비하는 방법.", body: "골프 전날 회식이 잡히면 분위기와 컨디션 사이에서 고민하게 됩니다. 무리한 음주와 수면 부족은 다음 날 집중력과 체력에 영향을 줄 수 있으므로 물을 함께 마시고 귀가 시간을 정해 두는 것이 좋습니다. 의약품 성분이 포함된 제품과 술을 함께 복용하는 것은 위험할 수 있으니, 카마그라를 포함한 제품은 음주와의 관계 및 복용 가능 여부를 약사나 의사에게 반드시 확인하세요." },
  { title: "예전처럼 즐기고 싶은데 에너지가 따라주지 않을 때", category: "골프·에너지", excerpt: "좋아하는 골프를 오래 즐기기 위해 몸의 신호를 듣는 시간.", body: "골프를 좋아하는 마음은 그대로인데 체력과 에너지가 예전 같지 않다고 느끼는 순간이 있습니다. 무리해서 결과를 만회하기보다 라운딩 간격, 수면, 식사, 음주, 복용약 변화를 기록해 보세요. 카마그라는 개인의 건강 상태에 따라 적합성이 달라질 수 있는 의약품 계열 제품이므로, 활력 저하를 해결한다고 단정하지 말고 정확한 상담을 거쳐 선택해야 합니다." },
  { title: "18홀 후 체력이 급격히 떨어진다면 나이가 아닌 회복 루틴의 문제", category: "골프·회복", excerpt: "라운딩 후 피로를 단순한 체력 저하로 넘기지 않는 관리법.", body: "라운딩 후 피로는 수면 부족, 수분 섭취, 전날 음주, 식사, 운동량이 함께 영향을 줄 수 있습니다. 먼저 컨디션을 기록하고, 피로가 반복되면서 부부생활에도 자신감 저하가 이어진다면 단순한 체력 문제로 넘기지 말고 건강 상태를 상담해 보는 흐름이 자연스럽습니다. 그 과정에서 비아그라나 카마그라 같은 제품을 바로 선택하기보다 성분과 복용 가능 여부를 먼저 확인하는 것이 중요합니다." },
  { title: "부부생활이 부담스러워지는 이유, 체력보다 ‘실패할까 봐’라는 긴장", category: "골프·자신감", excerpt: "완벽한 라운딩 후에도 집에 돌아오면 생기는 고민에 대하여.", body: "라운딩을 잘 마쳤는데도 집에 돌아오면 피로와 긴장이 동시에 올라올 수 있습니다. 이때 무리하게 결과를 만들려 하기보다 충분히 쉬고, 파트너에게 현재 컨디션을 솔직히 말하는 것이 관계 회복의 출발점입니다. 증상이 반복된다면 의료진과 상담하면서 필요한 경우 발기부전 치료제의 종류와 주의사항을 알아보는 방식이 안전합니다." },
  { title: "라운딩 후 회복 저하는 부부생활 고민을 점검하는 건강 신호", category: "골프·활력", excerpt: "지속적이거나 갑작스러운 변화는 상담을 권하는 몸의 메시지.", body: "발기 기능의 변화가 피로·스트레스·음주·혈관 건강과 함께 나타난다면 생활 습관만의 문제인지 확인할 필요가 있습니다. 지속적이거나 갑작스러운 변화는 상담을 권할 수 있는 신호입니다. 비아그라는 실데나필 성분의 대표적인 처방 치료제이고, 카마그라는 제품의 허가·유통 경로와 실제 성분을 반드시 확인해야 하므로, 온라인 광고만 보고 같은 제품처럼 판단하지 않도록 주의해야 합니다." },
  { title: "골프 전날 식단보다 더 중요한 것은 현재 복용 중인 약물 확인", category: "골프·안전", excerpt: "라운딩 전후의 안전을 위해 반드시 체크해야 할 약물 상호작용.", body: "라운딩 전날 음주, 심혈관 약물, 혈압약, 다른 발기부전 치료제 등을 함께 고려해야 합니다. 특히 질산염 계열 약물이나 니트레이트가 포함된 제품과 PDE5 억제제 계열 약물은 함께 사용하면 위험할 수 있으므로 의료진 확인이 필요합니다. 따라서 카마그라·비아그라를 선택할 때는 효과보다 복용 중인 약, 심혈관 질환, 음주 여부, 정품·허가 여부 확인을 먼저 설명하는 구성이 신뢰도를 높입니다." },
  { title: "완벽한 라운딩 후 완벽한 부부생활, 성과보다 편안한 컨디션이 우선", category: "골프·관계", excerpt: "성과 위주의 강박에서 벗어나 서로가 만족하는 활력을 찾는 법.", body: "골프와 부부생활 모두 성과만으로 평가하면 부담이 커집니다. 라운딩 강도와 회복 시간을 조절하고, 파트너와 기대치를 대화하며, 필요할 때 전문 상담을 받는 것이 현실적인 해결책입니다. 비아그라나 카마그라를 고려하더라도 제품명보다 의료진 상담, 정확한 성분, 개인별 금기사항, 합법적 유통 경로를 먼저 확인해야 한다는 메시지를 기억하세요." },
  ...vitalityStories,
];

export const storyPath = (index: number) => `/mens-common-ground/${index + 1}`;

const faqItems = [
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
    q: "상담은 어떤 방식으로 진행되나요?",
    a: "상담 요청을 남기면 현재 복용약과 건강 상태를 확인하는 데 필요한 안내를 드립니다. 이 페이지는 정보 제공용이며, 진단이나 처방을 대신하지 않습니다.",
  },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openStory, setOpenStory] = useState<number | null>(null);
  const [storyFilter, setStoryFilter] = useState("전체");
  const [storyFontScale, setStoryFontScale] = useState(1);
  const storyCategories = ["전체", "골프", "피로회복", "술자리", "자신감", "에너지", "정보 가이드", "중장년 활력관리"];
  const recommendedStoryIndexes = [2, 3, 20, 21];
  const filteredStories = mensStories.filter((story) => storyFilter === "전체" || story.category.includes(storyFilter) || (storyFilter === "피로회복" && (story.category.includes("과로") || story.category.includes("활력"))));

  useEffect(() => {
    document.title = "정력원 | 중년활력 정력원: 4060 남성건강·활력·기력 정보 | POWERMAN.BEST";
    const faqStructured = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqItems.map(item => ({ "@type": "Question", "name": item.q, "acceptedAnswer": { "@type": "Answer", "text": item.a } })) };
    let script = document.getElementById("home-faq-structured-data") as HTMLScriptElement | null;
    if (!script) { script = document.createElement("script"); script.id = "home-faq-structured-data"; script.type = "application/ld+json"; document.head.appendChild(script); }
    script.textContent = JSON.stringify(faqStructured);
  }, []);

  return (
    <div className="site-shell">
      <div className="top-alert">
        <div className="container top-alert-inner">
          <span className="alert-dot" />
          <span>의약품 성분 포함 제품 · 구매 전 전문가 상담을 권장합니다</span>
          <span className="top-alert-note">40~60대를 위한 차분한 정보 안내</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="중년활력 정력원 홈">
            <img src={logoImage} alt="중년활력 정력원 로고" className="brand-mark" />
            <span className="brand-copy"><strong>중년활력</strong><small>정력원</small></span>
          </a>
          <nav className={mobileMenu ? "main-nav open" : "main-nav"} aria-label="주요 메뉴">
            <a href="#product" onClick={() => setMobileMenu(false)}>제품 안내</a>
            <a href="#analysis" onClick={() => setMobileMenu(false)}>정보분석</a>
            <a href="#guide" onClick={() => setMobileMenu(false)}>정보가이드</a>
            <a href="#safety" onClick={() => setMobileMenu(false)}>안전 정보</a>
            <a href="#mens-story" onClick={() => setMobileMenu(false)}>남성공감</a>
            <a href="/vitality-care" onClick={() => setMobileMenu(false)}>활력관리</a>
            <a href="#faq" onClick={() => setMobileMenu(false)}>FAQ</a>
          </nav>
          <div className="purchase-cta-wrap"><span className="purchase-offer-badge">기간 한정 특가 진행 중</span><a className="nav-cta nav-purchase" href={PURCHASE_URL} target="_blank" rel="noopener noreferrer" aria-label="장바구니 아이콘과 함께 구매 페이지 열기"><ShoppingCart size={19} strokeWidth={2.4} /> <span>구매하기</span> <ArrowRight size={17} /></a></div>
          <button className="menu-toggle" onClick={() => setMobileMenu((value) => !value)} aria-label="메뉴 열기">
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-glow" />
          <div className="container hero-grid">
            <div className="hero-copy reveal-up">
              <p className="eyebrow"><span>01</span> JUNGNYEOKWON · MATURE VITALITY · 4060 MEN</p>
              <h1><span className="hero-opening">중년남성건강 활력<br /><em>부터 챙기세요!</em></span><span className="hero-opening-divider" />중년남성기력 <a className="hero-brand-link" href={purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label="정력원 구매 페이지 열기"><span className="hero-brand-lockup"><span className="hero-brand-name">정력원</span><span className="hero-brand-mark" aria-hidden="true"><Sparkles size={22} strokeWidth={2.6} /></span></span></a><br /><em>먼저 정확히</em><br />확인하세요.</h1>
              <p className="hero-lede">중년 남성의 자신감, 정력원이 함께합니다. 성급한 선택보다 중요한 건 나에게 맞는지 확인하는 일입니다. 정력원의 제품 정보와 복용 전 체크 포인트를 지금 확인하세요.</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => scrollToId("product")}>정력원 제품 보기 <ArrowRight size={18} /></button>
                <button className="text-button" onClick={() => scrollToId("safety")}>복용 전 확인하기 <ArrowDown size={16} /></button>
              </div>
              <div className="hero-trust"><ShieldCheck size={19} /><span>정보 제공 목적 · 전문가 상담 권장</span></div>
            </div>
            <div className="hero-visual reveal-up delay-1">
              <a className="hero-logo-badge" href={purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label="정력원 로고 구매 페이지 열기"><img src={jungnyeokwonLogo} alt="정력원 강렬한 레드 원형 엠블럼" /></a>
              <a className="hero-image-wrap hero-product-link" href={purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label="카마그라 제품 구매 페이지 열기"><img src={heroImage} alt="카마그라 오랄젤리 제품을 표현한 편집 사진" /></a>
              <div className="hero-stamp"><span>PRODUCT</span><strong>01</strong><small>정품 확인부터</small></div>
            </div>
          </div>
          <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><div /></div>
        </section>

        <section className="quick-strip">
          <div className="container quick-grid">
            <div className="quick-intro"><span className="section-index">02</span><p>제품을 보기 전,<br /><strong>세 가지를 확인하세요.</strong></p></div>
            <div className="quick-item"><span>01</span><FileCheck2 size={23} /><div><strong>성분과 제형</strong><small>무엇이 들어 있는지</small></div></div>
            <div className="quick-item"><span>02</span><Clock3 size={23} /><div><strong>복용 전 상담</strong><small>현재 복용약과 건강 상태</small></div></div>
            <div className="quick-item"><span>03</span><ShieldCheck size={23} /><div><strong>판매처 확인</strong><small>출처와 보관 상태까지</small></div></div>
          </div>
        </section>

        <section className="section product-section" id="product">
          <div className="container split-layout">
            <div className="section-side"><span className="section-index">03</span><p>PRODUCT<br /><strong>정력원</strong></p><span className="side-rule" /></div>
            <div className="product-content">
              <div className="section-heading"><p className="eyebrow">JUNGNYEOKWON · ORAL JELLY</p><h2>중년남성건강 위한<br /><em>정확한 정보</em>를 담았습니다.</h2><p>정력원 캠페인이 제안하는 오랄젤리는 물 없이 섭취할 수 있는 젤리형 제품입니다. 제형과 성분을 이해한 뒤, 나에게 맞는지 전문가와 함께 확인하세요.</p></div>
              <div className="product-card">
                <div className="product-card-visual"><a className="product-image-link" href={purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label="카마그라 오랄젤리 제품 구매 페이지 열기"><img src={detailImage} alt="카마그라 오랄젤리 제품 상세 이미지" /></a><span className="product-tag">KAMAGRA<br />ORAL JELLY</span></div>
                <div className="product-card-info"><div className="card-kicker">JUNGNYEOKWON · ORAL JELLY</div><h3><span className="product-brand-name">정력원</span> 오랄젤리<br /><span>100mg 안내</span></h3><p>실데나필 성분을 포함한 젤리형 제품. 정력원이 제안하는 정확한 용량과 복용 가능 여부는 전문가 확인이 필요합니다.</p><div className="spec-row"><div><small>제형</small><strong>젤리형</strong></div><div><small>확인 항목</small><strong>성분 · 용량</strong></div><div><small>우선순위</small><strong>상담 먼저</strong></div></div><button className="outline-button" onClick={() => scrollToId("contact")}>제품 상담 안내 <ArrowRight size={16} /></button></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section gallery-section" id="gallery">
          <div className="container gallery-wrap">
            <div className="gallery-heading"><p className="eyebrow">PRODUCT GALLERY</p><span className="section-index">03—A</span><h2>실제 제품을<br /><em>가까이 확인하세요.</em></h2><p>제품 이미지를 클릭하면 구매 페이지로 이동합니다. 제품명·제형·포장 상태를 확인하고 필요한 내용을 상담 전에 살펴보세요.</p></div>
            <div className="gallery-grid">{galleryItems.map((item, index) => <article className="gallery-card" key={item.src}><a className="gallery-image" href={purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label={`${item.label} 구매 페이지 열기`}><img src={item.src} alt={item.label} /></a><div className="gallery-meta"><strong>{item.label}</strong><small>{item.note}</small><button className="gallery-expand-button" type="button" onClick={() => setLightboxIndex(index)} aria-label={`${item.label} 확대 보기`}>이미지 확대 <ArrowRight size={14} /></button></div><ArrowRight className="gallery-arrow" size={16} /></article>)}</div>
          </div>
        </section>

        {lightboxIndex !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="제품 이미지 확대" onClick={() => setLightboxIndex(null)}><button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="확대 이미지 닫기"><X size={24} /></button><div className="lightbox-panel" onClick={(event) => event.stopPropagation()}><a className="lightbox-image-link" href={purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label={`${galleryItems[lightboxIndex].label} 구매 페이지 열기`}><img src={galleryItems[lightboxIndex].src} alt={galleryItems[lightboxIndex].label} /></a><div><strong>{galleryItems[lightboxIndex].label}</strong><span>{galleryItems[lightboxIndex].note}</span></div></div></div>}

        <section className="section ink-section" id="safety">
          <div className="container split-layout safety-layout">
            <div className="section-side light-side"><span className="section-index">04</span><p>SAFETY<br /><strong>안전 정보</strong></p><span className="side-rule" /></div>
            <div className="safety-content"><div className="section-heading light-heading"><p className="eyebrow">BEFORE YOU CHOOSE</p><h2>복용 전, 이 네 가지를<br /><em>꼭 확인해 주세요.</em></h2><p>건강 상태와 복용 중인 약에 따라 주의가 필요합니다. 아래 항목에 하나라도 해당된다면 제품 선택보다 먼저 의료진과 상담하세요.</p></div><div className="safety-grid"><div className="safety-box"><span>01</span><CircleAlert size={22} /><h3>심혈관 질환 이력</h3><p>협심증·심근경색 등 심혈관 질환이 있거나 관련 치료 중인 경우</p></div><div className="safety-box"><span>02</span><CircleAlert size={22} /><h3>질산염 계열 약물</h3><p>니트로글리세린 등 질산염 계열 약물 복용 중인 경우</p></div><div className="safety-box"><span>03</span><CircleAlert size={22} /><h3>혈압·간·신장 상태</h3><p>혈압 치료 중이거나 간·신장 기능에 이상이 있는 경우</p></div><div className="safety-box safety-box-accent"><span>04</span><ShieldCheck size={22} /><h3>전문가에게 먼저 질문</h3><p>현재 드시는 약 이름을 준비해 의사 또는 약사에게 확인하세요.</p></div></div><div className="safety-note"><CircleAlert size={20} /><p><strong>중요 안내</strong> 카마그라는 의약품 성분을 포함할 수 있습니다. 본 페이지는 의학적 진단이나 처방을 대신하지 않으며, 이상 증상이 있을 경우 즉시 의료기관의 도움을 받으세요.</p></div></div>
          </div>
        </section>

        <section className="section compare-section" id="compare">
          <div className="container compare-wrap"><div className="compare-heading"><p className="eyebrow">A SIMPLE CHECKLIST</p><span className="section-index">05</span><h2>선택은 단순하게.<br /><em>확인은 꼼꼼하게.</em></h2><p>카마그라를 알아볼 때 아래 네 가지 정보를 한 번에 확인하면 상담이 훨씬 쉬워집니다.</p></div><div className="checklist"><div className="check-row"><span>01</span><Check size={19} /><div><strong>주성분</strong><p>실데나필 포함 여부와 용량</p></div><b>확인</b></div><div className="check-row"><span>02</span><Check size={19} /><div><strong>제조·유통 정보</strong><p>출처, 포장, 유통기한</p></div><b>확인</b></div><div className="check-row"><span>03</span><Check size={19} /><div><strong>현재 복용약</strong><p>함께 복용해도 되는지</p></div><b>상담</b></div><div className="check-row"><span>04</span><Check size={19} /><div><strong>보관 상태</strong><p>직사광선·고온다습 환경 피하기</p></div><b>확인</b></div></div></div>
        </section>

        <section className="section insight-section" id="analysis">
          <div className="container insight-layout"><div className="section-side"><span className="section-index">05—A</span><p>INSIGHT<br /><strong>정보분석</strong></p><span className="side-rule" /></div><div className="insight-content"><div className="section-heading"><p className="eyebrow">READ BEFORE YOU BUY</p><h2>이름보다 중요한 건<br /><em>확인할 내용</em>입니다.</h2><p>검색 결과만 보고 서두르지 않도록, 카마그라 관련 제품을 살펴볼 때 필요한 판단 기준을 세 가지로 정리했습니다.</p></div><div className="insight-grid">{analysisItems.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></div>
        </section>

        <section className="section guide-section" id="guide">
          <div className="container guide-layout"><div className="guide-heading"><p className="eyebrow">A PRACTICAL GUIDE</p><span className="section-index">05—B</span><h2>처음이라면<br /><em>이 순서대로</em> 확인하세요.</h2><p>어렵게 느껴지는 제품 정보를 상담 전 세 단계로 나누었습니다. 한 단계씩 확인하면 질문도 더 구체적으로 준비할 수 있습니다.</p></div><div className="guide-list">{guideItems.map((item) => <article key={item.no}><span>{item.no}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><ArrowRight size={18} /></article>)}</div></div>
        </section>

        <section className="section mens-story-section" id="mens-story">
          <div className="container mens-story-layout"><div className="story-heading"><p className="eyebrow">MEN'S COMMON GROUND</p><span className="section-index">07</span><h2>중년남성활력 고민을<br /><em>조용히 꺼내봅니다.</em></h2><p>자신감, 과로, 골프 모임, 회식, 떨어지는 에너지. 비슷한 시간을 지나고 있는 남성들을 위한 공감형 정보 콘텐츠입니다.</p></div><div className="story-board"><div className="story-filters" aria-label="남성공감 주제 필터">{storyCategories.map((category) => <button key={category} className={storyFilter === category ? "active" : ""} onClick={() => setStoryFilter(category)} aria-pressed={storyFilter === category}>{category === "중장년 활력관리" ? "활력관리" : category}</button>)}</div><p className="story-result-count">{storyFilter === "전체" ? "전체 글" : storyFilter} · {filteredStories.length}편</p><div className="story-grid">{filteredStories.map((story) => { const index = mensStories.indexOf(story); return <button className="story-card" key={story.title} onClick={() => { setOpenStory(index); setStoryFontScale(1); }}>{story.image && <img className="story-card-image" src={story.image} alt={story.imageAlt || story.title} loading="lazy" />}<div className="story-card-meta"><span>{story.category}</span>{recommendedStoryIndexes.includes(index) && <b className="story-badge">추천</b>}</div><h3>{story.title}</h3><p>{story.excerpt}</p><b>읽어보기 <ArrowRight size={15} /></b></button>; })}</div></div></div>
        </section>
        {openStory !== null && <div className="story-modal" role="dialog" aria-modal="true" aria-label="남성공감 글 읽기" onClick={() => setOpenStory(null)}><button className="story-modal-close" onClick={() => setOpenStory(null)} aria-label="글 닫기"><X size={23} /></button><article onClick={(event) => event.stopPropagation()}><div className="story-modal-top"><span>{mensStories[openStory].category}</span><div className="story-reading-tools"><button onClick={() => setStoryFontScale((value) => Math.min(value + 0.1, 1.4))} aria-label="글씨 크기 확대">글씨 크게</button><button onClick={() => { const shareData = { title: mensStories[openStory].title, text: mensStories[openStory].excerpt, url: window.location.href }; if (navigator.share) navigator.share(shareData).catch(() => undefined); else window.alert("카카오톡 공유는 카카오톡 앱 또는 공유 메뉴에서 이용할 수 있습니다."); }} aria-label="카카오톡으로 글 공유하기">카카오톡 공유</button></div></div><h2>{mensStories[openStory].title}</h2><p className="story-modal-body" style={{ fontSize: `${storyFontScale}em` }}>{mensStories[openStory].body}</p><div className="story-related"><h3>이 글과 함께 읽어보세요</h3><div>{mensStories.map((story, index) => ({ story, index })).filter(({ story, index }) => index !== openStory && (story.category === mensStories[openStory].category || story.category.split("·")[0] === mensStories[openStory].category.split("·")[0])).slice(0, 3).map(({ story, index }) => <a href={storyPath(index)} key={story.title}><span>{story.category}</span><strong>{story.title}</strong><ArrowRight size={15} /></a>)}</div></div><div className="story-modal-actions"><button className="story-consult-button" onClick={() => { setOpenStory(null); scrollToId("contact"); }}>상담하기 <ArrowRight size={16} /></button><button className="story-reset-button" onClick={() => setStoryFontScale(1)}>기본 크기</button></div><small>중년활력 정력원 남성공감 · 정보 제공 목적의 콘텐츠</small></article></div>}

        <section className="section service-section" id="service">
          <div className="container service-layout"><div className="section-side"><span className="section-index">06—A</span><p>ORDER<br /><strong>안심 안내</strong></p><span className="side-rule" /></div><div className="service-content"><div className="section-heading"><p className="eyebrow">DELIVERY & RETURN</p><h2>중년남성기력 관리까지,<br /><em>과정을 투명하게</em> 안내합니다.</h2><p>중장년층 고객이 배송 과정과 환불 기준을 쉽게 이해할 수 있도록 핵심만 정리했습니다. 실제 운영 정책에 맞게 연락처·기간·택배사를 최종 입력해 주세요.</p></div><div className="service-grid"><article><span>01 · 배송 안내</span><h3>안전한 포장과 배송</h3><p>주문 확인 후 영업일 기준 배송이 진행됩니다. 상품은 외부에서 내용물이 드러나지 않도록 포장하며, 배송 기간과 운송장 정보는 상담 채널을 통해 안내합니다.</p><div className="service-line"><strong>배송 전</strong><span>주문 정보·주소 확인</span></div><div className="service-line"><strong>배송 중</strong><span>운송장 확인 안내</span></div></article><article><span>02 · 환불 규정</span><h3>받으신 뒤에도 확인할 수 있게</h3><p>상품 수령 전 취소와 배송 중 파손·오배송 문의는 상담 채널로 접수해 주세요. 개봉·훼손·사용 흔적이 있는 상품의 환불 여부는 관련 규정과 실제 운영 정책에 따라 확인합니다.</p><div className="service-line"><strong>문의 시</strong><span>주문번호·사진 준비</span></div><div className="service-line"><strong>주의</strong><span>실제 판매 정책 우선</span></div></article></div><div className="service-disclaimer"><CircleAlert size={19} /><p><strong>운영 전 확인 필요</strong> 현재 페이지의 배송·환불 문구는 정보 구조용 초안입니다. 실제 판매를 시작하기 전 사업자 정보, 통신판매업 신고 정보, 배송비, 취소·반품 가능 기간을 법률·운영 기준에 맞게 확정해 주세요.</p></div></div></div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-layout"><div className="section-side"><span className="section-index">06</span><p>FAQ<br /><strong>자주 묻는<br />질문</strong></p><span className="side-rule" /></div><div className="faq-content"><div className="section-heading"><p className="eyebrow">CLEAR ANSWERS</p><h2>궁금한 점을<br /><em>차분히 확인하세요.</em></h2></div><div className="faq-list">{faqItems.map((item, index) => <div className={openFaq === index ? "faq-item active" : "faq-item"} key={item.q}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span><i>0{index + 1}</i>{item.q}</span><ChevronDown size={20} /></button>{openFaq === index && <p>{item.a}</p>}</div>)}</div></div></div>
        </section>

        <section className="contact-section" id="contact"><div className="container contact-inner"><div><p className="eyebrow">NEXT STEP</p><h2>궁금한 점은<br /><em>상담으로 확인하세요.</em></h2><p>구매를 서두르기보다, 현재 상태에 맞는지 먼저 물어보세요.</p></div></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><div className="brand footer-brand"><img src={logoImage} alt="중년활력 정력원 로고" className="brand-mark" /><span className="brand-copy"><strong>중년활력</strong><small>정력원</small></span></div><p>정보 제공 목적의 랜딩 페이지입니다. 의약품 관련 선택은 의료 전문가와 상의하세요.</p><span>© 2026 JUNGNYEOKWON</span></div></footer>
    </div>
  );
}
