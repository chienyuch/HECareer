export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    value: "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";
  }[];
}

export const questions: Question[] = [
  {
    id: 1,
    text: "在社交聚會中，你通常會：",
    options: [
      { text: "與許多人交流，包括陌生人 (E)", value: "E" },
      { text: "只與少數熟識的人深入交談 (I)", value: "I" }
    ]
  },
  {
    id: 2,
    text: "你更傾向於關注：",
    options: [
      { text: "當下的現實與具體細節 (S)", value: "S" },
      { text: "未來的可能性與大方向 (N)", value: "N" }
    ]
  },
  {
    id: 3,
    text: "做決定時，你通常優先考慮：",
    options: [
      { text: "邏輯分析與客觀事實 (T)", value: "T" },
      { text: "他人的感受與價值觀 (F)", value: "F" }
    ]
  },
  {
    id: 4,
    text: "你的生活方式更傾向於：",
    options: [
      { text: "有計劃、有條理，喜歡提前決定 (J)", value: "J" },
      { text: "隨性、靈活，喜歡保留選擇餘地 (P)", value: "P" }
    ]
  },
  {
    id: 5,
    text: "忙碌了一整天後，你如何恢復能量？",
    options: [
      { text: "與朋友出去聚會或聊天 (E)", value: "E" },
      { text: "獨自安靜地看書或休息 (I)", value: "I" }
    ]
  },
  {
    id: 6,
    text: "學習新事物時，你喜歡：",
    options: [
      { text: "先了解具體的操作步驟 (S)", value: "S" },
      { text: "先理解背後的理論與概念 (N)", value: "N" }
    ]
  },
  {
    id: 7,
    text: "當朋友遇到困難時，你通常會：",
    options: [
      { text: "幫他分析問題並提供解決方案 (T)", value: "T" },
      { text: "給予情感上的支持與安慰 (F)", value: "F" }
    ]
  },
  {
    id: 8,
    text: "面對截止日期，你通常：",
    options: [
      { text: "提早規劃並按部就班完成 (J)", value: "J" },
      { text: "在最後一刻衝刺完成 (P)", value: "P" }
    ]
  }
];
