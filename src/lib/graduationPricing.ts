export const PROJECT_TOTAL = 8000;

export const MIN_MEMBERS = 8;
export const MAX_MEMBERS = 12;

/** نسب الدفع لكل فصل: 15% + 15% + 20% + 40% + 10% = 100% */
export const CHAPTER_PAYMENT_PERCENTAGES = [15, 15, 20, 40, 10] as const;

export const CHAPTER_PAYMENT_LABELS = [
  "الفصل الأول",
  "الفصل الثاني",
  "الفصل الثالث",
  "الفصل الرابع",
  "الفصل الخامس",
] as const;

export const TEAM_SIZE_OPTIONS = [8, 9, 10, 11, 12] as const;

export function clampMembers(value: number) {
  if (!Number.isFinite(value)) return MIN_MEMBERS;
  return Math.min(MAX_MEMBERS, Math.max(MIN_MEMBERS, Math.round(value)));
}

function roundToNearestFive(value: number) {
  return Math.round(value / 5) * 5;
}

export type ChapterPayment = {
  chapterNumber: number;
  label: string;
  percentage: number;
  amount: number;
};

export type TeamPricing = {
  members: number;
  /** 8000 ÷ عدد الأفراد قبل التقريب */
  exactShare: number;
  /** حصة الفرد بعد التقريب لأقرب 5 جنيهات */
  memberShare: number;
  /** هل تم تقريب حصة الفرد؟ */
  isRounded: boolean;
  chapters: ChapterPayment[];
};

/**
 * يحسب حصة كل فرد من إجمالي 8000 جنيه، ويقسّمها على الفصول الخمسة.
 * كل المبالغ أعداد صحيحة ومضاعفات 5، بدون كسور.
 */
export function getTeamPricing(members: number): TeamPricing {
  const safeMembers = clampMembers(members);
  const exactShare = PROJECT_TOTAL / safeMembers;
  const memberShare = roundToNearestFive(exactShare);

  const amounts = CHAPTER_PAYMENT_PERCENTAGES.map((percentage) =>
    roundToNearestFive((memberShare * percentage) / 100),
  );

  // نضبط فرق التقريب في الفصل الرابع (أكبر دفعة) عشان المجموع يساوي حصة الفرد.
  const currentTotal = amounts.reduce((sum, amount) => sum + amount, 0);
  amounts[3] += memberShare - currentTotal;

  return {
    members: safeMembers,
    exactShare,
    memberShare,
    isRounded: Math.abs(exactShare - memberShare) > 0.001,
    chapters: amounts.map((amount, index) => ({
      chapterNumber: index + 1,
      label: CHAPTER_PAYMENT_LABELS[index],
      percentage: CHAPTER_PAYMENT_PERCENTAGES[index],
      amount,
    })),
  };
}

export function formatEGP(value: number) {
  return `${Math.round(value).toLocaleString("en-US")} جنيه`;
}
