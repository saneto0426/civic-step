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
    title: "ひとつの活動に使える時間は？",
    sub: "移動時間を含めて、無理のないくらいを選んでください",
    options: [
      "1〜2時間",
      "半日ほど",
      "1日",
      "時間は相談したい",
    ],
  },
  {
    title: "参加する相手との関わり方は？",
    sub: "活動の進め方でイメージしやすいものを選んでください",
    options: [
      "一緒に体を動かす",
      "会話や交流をしながら",
      "企画や運営をする",
      "課題を調べて考える",
    ],
  },
  {
    title: "初めてでも参加しやすい形は？",
    sub: "今の自分に合う参加スタイルを選んでください",
    options: [
      "一人でも参加しやすい",
      "友達と一緒に参加したい",
      "スタッフが丁寧に案内してくれる",
      "事前説明のある活動",
    ],
  },
  {
    title: "参加してから何を感じたい？",
    sub: "活動を通じて大切にしたいものを選んでください",
    options: [
      "達成感",
      "地域とのつながり",
      "新しい視点",
      "成長や自信",
    ],
  },
];
