export type Review = {
  id: string;
  user_faculty: string;
  content: string;
  growth_point: string;
};

export type Activity = {
  id: string | number;
  match: number;
  title: string;
  category: string;
  place: string;
  time: string;
  date: string;
  image: string;
  description: string;
  tags: string[];
  growth: string[];
  external_url?: string;
  reviews?: Review[];
};

export const quiz = [
  {
    title: "まず、興味のある分野は？",
    sub: "直感でひとつ選んでください",
    options: [
      "環境・自然",
      "教育・子ども",
      "地域・まちづくり",
      "福祉・サポート",
    ],
  },
  {
    title: "どのくらいの頻度なら参加できそう？",
    sub: "今の生活に無理のない範囲で大丈夫です",
    options: [
      "まずは1回だけ",
      "月に1〜2回",
      "週に1回",
      "予定に合わせて決めたい",
    ],
  },
  {
    title: "活動で得たいものは？",
    sub: "あなたが少しでも惹かれるものを選んでください",
    options: [
      "新しい人との出会い",
      "就活にも活きる経験",
      "専門性やスキル",
      "誰かの役に立つ実感",
    ],
  },
  {
    title: "活動しやすいエリアは？",
    sub: "複数のエリアにまたがる活動もあります",
    options: [
      "青山キャンパス周辺",
      "相模原キャンパス周辺",
      "自宅の近く",
      "オンライン・場所は問わない",
    ],
  },
  {
    title: "どんな人と一緒に活動したい？",
    sub: "参加イメージに近いものを選んでください",
    options: [
      "子どもたち",
      "地域の人",
      "学生や仲間",
      "支援が必要な方",
    ],
  },
  {
    title: "活動を始めるとき、どれくらいの準備が必要でも大丈夫？",
    sub: "今の気持ちに近いものを選んでください",
    options: [
      "準備はほぼ不要",
      "簡単な説明だけ聞けば",
      "事前研修があれば",
      "少し覚悟して挑戦したい",
    ],
  },
  {
    title: "どんな雰囲気の活動に惹かれますか？",
    sub: "直感でひとつ選んでください",
    options: [
      "のんびり地域交流",
      "チームで計画する",
      "体を動かす",
      "考えて課題を解決する",
    ],
  },
  {
    title: "活動を通して一番大事にしたいことは？",
    sub: "一番近いものを選んでください",
    options: [
      "楽しい時間",
      "成長や学び",
      "人とのつながり",
      "社会への貢献",
    ],
  },
];
