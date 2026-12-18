import type { Activity } from "@/app/_data/mock-data";

export function rankActivities(
  activities: Activity[],
  answers: string[],
): Activity[] {
  if (!answers || answers.length === 0) return activities;

  const [
    interest,
    frequency,
    goal,
    area,
    companion,
    preparation,
    atmosphere,
    priority,
  ] = answers;

  return activities
    .map((activity) => {
      let score = 48;
      const text = [
        activity.title,
        activity.category,
        activity.place,
        activity.time,
        activity.description,
        ...(activity.tags || []),
      ].join(" ");
      const matchKey = `${activity.id}:${activity.title}`;
      const smallVariation =
        Array.from(matchKey).reduce((sum, char) => sum + char.charCodeAt(0), 0) %
        5;

      // Q1: 興味分野
      if (interest) {
        const keyword = interest.split("・")[0]; // 「環境」「教育」「地域」「福祉」
        if (text.includes(keyword)) score += 12;
      }

      // Q2: 参加頻度
      if (frequency) {
        if (
          frequency.includes("1回") &&
          (text.includes("単発") || text.includes("週末"))
        )
          score += 7;
        else if (frequency.includes("週") && text.includes("週")) score += 7;
        else if (frequency.includes("月") && text.includes("月")) score += 7;
        else score += 3;
      }

      // Q3: 得たい経験
      if (goal) {
        if (
          goal.includes("就活") &&
          (text.includes("就活") || text.includes("企画"))
        )
          score += 5;
        else if (
          goal.includes("出会い") &&
          (text.includes("交流") ||
            text.includes("チーム") ||
            text.includes("コミュニケーション"))
        )
          score += 5;
        else score += 2;
      }

      // Q4: エリア
      if (area) {
        if (
          area.includes("青山") &&
          (activity.place.includes("青山") || activity.place.includes("渋谷"))
        )
          score += 4;
        else if (area.includes("相模原") && activity.place.includes("相模原"))
          score += 4;
        else score += 2;
      }

      // Q5: 一緒に活動したい相手
      if (companion) {
        const companionKeyword =
          companion === "子どもたち"
            ? "子ども"
            : companion === "地域の人"
              ? "地域"
              : companion === "学生や仲間"
                ? "チーム"
                : "支援";
        if (text.includes(companionKeyword)) score += 4;
      }

      // Q6: 準備のしやすさ
      if (preparation) {
        if (
          preparation.includes("準備はほぼ不要") &&
          (text.includes("初心者") || text.includes("単発"))
        )
          score += 3;
        else if (
          preparation.includes("研修") &&
          (text.includes("研修") || text.includes("説明"))
        )
          score += 3;
        else score += 2;
      }

      // Q7: 活動の雰囲気
      if (atmosphere) {
        const atmosphereKeyword =
          atmosphere.includes("地域交流")
            ? "交流"
            : atmosphere.includes("計画")
              ? "企画"
              : atmosphere.includes("体を動かす")
                ? "環境"
                : "課題";
        if (text.includes(atmosphereKeyword)) score += 3;
      }

      // Q8: 活動を通して大事にしたいこと
      if (priority) {
        const priorityKeyword =
          priority.includes("成長")
            ? "成長"
            : priority.includes("つながり")
              ? "交流"
              : priority.includes("貢献")
                ? "地域"
                : "楽し";
        if (text.includes(priorityKeyword) || text.includes("就活")) score += 3;
      }

      return {
        ...activity,
        match: Math.min(score + smallVariation, 96),
      };
    })
    .sort((a, b) => b.match - a.match);
}
