export type TasteProfile = {
  amami: number; // 甘味
  umami: number; // 旨味
  kaori: number; // 香り
  shibumi: number; // 渋味
  koku: number; // コク
};

export type Tea = {
  id: string;
  name: string;
  kana: string;
  category: string;
  price: number;
  image: string;
  description: string;
  taste: TasteProfile;
  recommendedTemp: string;
  pairing: string;
  limited?: boolean;
};

export const teas: Tea[] = [
  {
    id: "sencha",
    name: "煎茶",
    kana: "Sencha",
    category: "レギュラー",
    price: 1800,
    image: "/images/tea-sencha.svg",
    description:
      "森町の澄んだ空気と朝霧が育てた、清々しい香りとほのかな渋みが調和する一杯。日々の暮らしに寄り添う、遠州森乃茶の基本となるお茶です。",
    taste: { amami: 55, umami: 60, kaori: 80, shibumi: 65, koku: 50 },
    recommendedTemp: "70℃前後",
    pairing: "季節の上生菓子",
  },
  {
    id: "fukamushi",
    name: "深蒸し茶",
    kana: "Fukamushi-cha",
    category: "レギュラー",
    price: 2100,
    image: "/images/tea-fukamushi.svg",
    description:
      "茶葉をじっくりと深く蒸すことで生まれる、まろやかな旨味と濃厚なコク。とろりとした口当たりは、静かな午後にふさわしい一杯です。",
    taste: { amami: 70, umami: 85, kaori: 55, shibumi: 40, koku: 80 },
    recommendedTemp: "65℃前後",
    pairing: "抹茶ロールケーキ",
  },
  {
    id: "kabuse",
    name: "かぶせ茶",
    kana: "Kabuse-cha",
    category: "上級",
    price: 3200,
    image: "/images/tea-kabuse.svg",
    description:
      "収穫前の茶畑に覆いをかけ、日光を和らげて育てる特別な製法。渋みが抑えられ、玉露に近い上品な甘みと旨味が広がります。",
    taste: { amami: 85, umami: 90, kaori: 65, shibumi: 25, koku: 70 },
    recommendedTemp: "60℃前後",
    pairing: "本わらび餅",
  },
  {
    id: "shungetsu",
    name: "春月",
    kana: "Shungetsu — 季節限定",
    category: "季節限定",
    price: 4500,
    image: "/images/tea-seasonal.svg",
    description:
      "一番茶のみを用いた、年に一度の数量限定茶。芽吹きの瞬間を閉じ込めたような、透き通る香りと余韻の長さが特徴です。",
    taste: { amami: 75, umami: 80, kaori: 95, shibumi: 30, koku: 60 },
    recommendedTemp: "65℃前後",
    pairing: "柚子羊羹",
    limited: true,
  },
];

export type Kit = {
  id: string;
  name: string;
  price: number;
  tagline: string;
  forBeginners: boolean;
  items: string[];
  kyusu: string;
  teaIncluded: string;
  strainer: boolean;
  manual: string;
  support: string;
  image: string;
};

export const kits: Kit[] = [
  {
    id: "starter",
    name: "Starter Kit",
    price: 2980,
    tagline: "はじめての一杯へ",
    forBeginners: true,
    items: ["急須（陶器）", "煎茶 30g", "茶こし", "簡易説明書"],
    kyusu: "陶器",
    teaIncluded: "煎茶 30g",
    strainer: true,
    manual: "簡易説明書",
    support: "メールサポート",
    image: "/images/kit-starter.svg",
  },
  {
    id: "standard",
    name: "Standard Kit",
    price: 5980,
    tagline: "日常を、上質に",
    forBeginners: false,
    items: ["急須（磁器）", "煎茶・深蒸し茶 各40g", "茶こし", "詳細説明書", "計量スプーン"],
    kyusu: "磁器",
    teaIncluded: "2種 各40g",
    strainer: true,
    manual: "詳細説明書",
    support: "メール・チャットサポート",
    image: "/images/kit-standard.svg",
  },
  {
    id: "premium",
    name: "Premium Kit",
    price: 9980,
    tagline: "淹れる時間を、味わいに",
    forBeginners: false,
    items: ["急須（磁器・作家物）", "煎茶・深蒸し・かぶせ 各50g", "茶こし", "職人監修ガイドブック", "湯冷まし"],
    kyusu: "磁器（作家物）",
    teaIncluded: "3種 各50g",
    strainer: true,
    manual: "職人監修ガイドブック",
    support: "優先チャットサポート",
    image: "/images/kit-premium.svg",
  },
  {
    id: "master",
    name: "Master Kit",
    price: 19800,
    tagline: "究極の一杯を、自宅で",
    forBeginners: false,
    items: ["鉄瓶", "急須（作家物・限定）", "全茶葉 各50g", "茶こし", "職人監修ガイドブック", "専属コンシェルジュ相談"],
    kyusu: "鉄瓶 + 作家物急須",
    teaIncluded: "全種類 各50g",
    strainer: true,
    manual: "職人監修ガイドブック（特装版）",
    support: "専属コンシェルジュ",
    image: "/images/kit-master.svg",
  },
];

export type Review = {
  name: string;
  role: string;
  rating: number;
  quote: string;
};

export const reviews: Review[] = [
  {
    name: "K. Sato",
    role: "コーヒー焙煎士",
    rating: 5,
    quote: "お茶の概念が変わりました。ハンドドリップと同じ集中がここにもあるとは思いませんでした。",
  },
  {
    name: "M. Tanaka",
    role: "デザイナー",
    rating: 5,
    quote: "淹れる時間まで楽しめます。仕事の合間の5分が、特別な儀式になりました。",
  },
  {
    name: "R. Yamamoto",
    role: "ホテル勤務",
    rating: 5,
    quote: "ホテルで飲んだ味を家でも。Premium Kitの急須とかぶせ茶の組み合わせが忘れられません。",
  },
  {
    name: "A. Kobayashi",
    role: "会社員",
    rating: 5,
    quote: "説明書が丁寧で、初めてでも失敗せずに淹れられました。香りの立ち方が全く違います。",
  },
];

export const faqs = [
  {
    q: "お茶を淹れたことがなくても大丈夫ですか？",
    a: "はい。Starter Kitには初心者向けの簡易説明書が付属しており、湯温と抽出時間の目安を写真付きでご案内しています。味シミュレーターで事前にイメージを掴んでからお試しいただくのもおすすめです。",
  },
  {
    q: "茶葉の賞味期限はどれくらいですか？",
    a: "開封前で製造から12ヶ月、開封後は風味を保つため1〜2ヶ月以内のご使用を推奨しております。密閉容器での保管をおすすめします。",
  },
  {
    q: "急須のお手入れ方法を教えてください。",
    a: "使用後は水またはぬるま湯で洗い、洗剤の使用は控えてください。茶渋は風味の一部として味わいに深みを与えるため、無理に落とす必要はありません。",
  },
  {
    q: "ギフト包装はできますか？",
    a: "Standard Kit以上のすべての商品で、和紙を使用したギフト包装（無料）を承っております。ご注文時の備考欄にご記入ください。",
  },
  {
    q: "定期購入はありますか？",
    a: "現在準備中です。ニュースレターにご登録いただくと、開始次第いち早くご案内いたします。",
  },
];

export const stats = [
  { label: "創業", value: 1892, suffix: "年", isYear: true },
  { label: "茶葉の種類", value: 12, suffix: "種" },
  { label: "顧客満足度", value: 98, suffix: "%" },
  { label: "掲載メディア", value: 24, suffix: "媒体" },
];

export type QuizOption = { label: string; scores: Partial<TasteProfile> };
export type QuizQuestion = {
  id: string;
  question: string;
  options: QuizOption[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    question: "朝、コーヒーか紅茶を選ぶなら？",
    options: [
      { label: "深煎りコーヒーのような重厚さ", scores: { koku: 3, umami: 2 } },
      { label: "紅茶のような華やかな香り", scores: { kaori: 3, amami: 1 } },
    ],
  },
  {
    id: "q2",
    question: "休日の過ごし方は？",
    options: [
      { label: "静かに自宅で本を読む", scores: { umami: 2, amami: 2 } },
      { label: "外に出て気分転換する", scores: { kaori: 2, shibumi: 2 } },
    ],
  },
  {
    id: "q3",
    question: "甘いものは好きですか？",
    options: [
      { label: "かなり好き", scores: { amami: 3, umami: 1 } },
      { label: "控えめが好き", scores: { shibumi: 2, koku: 1 } },
    ],
  },
  {
    id: "q4",
    question: "初めての体験は？",
    options: [
      { label: "まず丁寧に説明を受けたい", scores: { umami: 1, amami: 1 } },
      { label: "感覚で楽しみたい", scores: { kaori: 2, koku: 1 } },
    ],
  },
  {
    id: "q5",
    question: "理想の一杯は？",
    options: [
      { label: "余韻が長く続くもの", scores: { koku: 2, shibumi: 1 } },
      { label: "後味がすっきりしたもの", scores: { kaori: 2, amami: 1 } },
    ],
  },
];
