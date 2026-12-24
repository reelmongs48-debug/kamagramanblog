import {
  KAMAGRA_PROMO_IMAGE,
  KAMAGRA_PROMO_WEBP,
  KAMAGRA_PROMO_WEBP_SM,
  STORY_LOGO_WEBP,
  STORY_LOGO_WEBP_SM,
  STORY_UNIFIED_LOGO,
  type ProductVariantId,
} from "@/src/constants/site";

export function JungnyeokwonEmblem({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? "w-10 h-10"
      : size === "lg"
      ? "w-24 h-24 md:w-28 md:h-28"
      : "w-14 h-14";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dims} select-none ${className}`}
      aria-label="정력원 공식 엠블럼"
    >
      <circle cx="60" cy="60" r="57" fill="#13202C" stroke="#F3B562" strokeWidth="2" />
      <circle cx="60" cy="60" r="49" stroke="#F3B562" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="60" cy="60" r="42" fill="#B8251E" />
      <text
        x="60"
        y="56"
        textAnchor="middle"
        fill="#FDFCF9"
        fontFamily="'Noto Serif KR', serif"
        fontWeight="900"
        fontSize="26"
        letterSpacing="1"
      >
        정력원
      </text>
      <line x1="36" y1="68" x2="84" y2="68" stroke="#F3B562" strokeWidth="1.2" strokeOpacity="0.7" />
      <text
        x="60"
        y="83"
        textAnchor="middle"
        fill="#F3B562"
        fontFamily="'IBM Plex Mono', monospace"
        fontWeight="600"
        fontSize="8.5"
        letterSpacing="1.6"
      >
        MATURE VITALITY
      </text>
    </svg>
  );
}

export function BrandMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#13202C" />
      <circle cx="20" cy="20" r="14" stroke="#F3B562" strokeWidth="1.75" />
      <circle cx="20" cy="20" r="10.5" fill="#B8251E" />
      <text
        x="20"
        y="24.5"
        textAnchor="middle"
        fill="#FDFCF9"
        fontFamily="'Noto Serif KR', serif"
        fontWeight="900"
        fontSize="12"
      >
        力
      </text>
    </svg>
  );
}

const VARIANT_ALT_MAP: Record<ProductVariantId, string> = {
  "week-pack": "정력원 카마그라 오랄젤리 100mg 1주일팩 공식 상품 이미지",
  "seven-flavors": "정력원 카마그라 오랄젤리 100mg 다양한 플레이버 구성 이미지",
  pineapple: "정력원 카마그라 오랄젤리 100mg 낱개 파우치 안내 이미지",
  tablet: "정력원 카마그라 100mg 제품 안내 이미지",
  "blister-detail": "정력원 카마그라 오랄젤리 100mg 정품 확인 이미지",
  "box-package": "정력원 카마그라 오랄젤리 100mg 포장 및 당일발송 안내 이미지",
};

export function ProductArtwork({
  variant,
  theme = "dark",
  className = "",
}: {
  variant: ProductVariantId;
  theme?: "dark" | "light";
  className?: string;
}) {
  const isDark = theme === "dark";
  const frameBg = isDark ? "bg-ink-950" : "bg-[#140e07]";
  const isHero = variant === "week-pack" && isDark;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl ${frameBg} ${className}`}
    >
      <picture>
        <source
          type="image/webp"
          srcSet={`${KAMAGRA_PROMO_WEBP_SM} 640w, ${KAMAGRA_PROMO_WEBP} 879w`}
          sizes="(max-width: 768px) 100vw, 600px"
        />
        <img
          src={KAMAGRA_PROMO_IMAGE}
          alt={VARIANT_ALT_MAP[variant]}
          width={879}
          height={586}
          className="w-full h-auto block object-contain"
          loading={isHero ? "eager" : "lazy"}
          decoding={isHero ? "sync" : "async"}
          fetchPriority={isHero ? "high" : "auto"}
        />
      </picture>
    </div>
  );
}

export function StoryEditorialVisual({
  category,
  className = "",
}: {
  category: string;
  className?: string;
}) {
  if (category.includes("카마그라")) {
    return (
      <div className={`relative w-full aspect-[16/9] overflow-hidden bg-[#140e07] ${className}`}>
        <picture>
          <source
            type="image/webp"
            srcSet={`${KAMAGRA_PROMO_WEBP_SM} 640w, ${KAMAGRA_PROMO_WEBP} 879w`}
            sizes="(max-width: 768px) 100vw, 420px"
          />
          <img
            src={KAMAGRA_PROMO_IMAGE}
            alt="정력원 카마그라 오랄젤리 100mg 제품 안내 이미지"
            width={640}
            height={427}
            className="w-full h-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[16/9] bg-paper-200/70 p-3 flex items-center justify-center overflow-hidden ${className}`}
    >
      <div className="h-full aspect-square rounded-full overflow-hidden shadow-sm">
        <picture>
          <source
            type="image/webp"
            srcSet={`${STORY_LOGO_WEBP_SM} 256w, ${STORY_LOGO_WEBP} 512w`}
            sizes="200px"
          />
          <img
            src={STORY_UNIFIED_LOGO}
            alt="중년활력 정력원 원형 로고"
            width={256}
            height={256}
            className="w-full h-full object-cover scale-[1.07]"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
    </div>
  );
}
