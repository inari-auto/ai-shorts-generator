export const VIDEO_GENRES = [
  { id: "trivia", label: "雑学・豆知識" },
  { id: "business", label: "ビジネス・自己啓発" },
  { id: "entertainment", label: "エンタメ・トーク" },
  { id: "lifehack", label: "ライフハック・HowTo" },
  { id: "story", label: "ストーリー・体験談" },
  { id: "review", label: "レビュー・比較" },
  { id: "motivation", label: "モチベ・名言系" },
  { id: "tech", label: "ガジェット・テック" },
] as const;

export type VideoGenreId = (typeof VIDEO_GENRES)[number]["id"];
