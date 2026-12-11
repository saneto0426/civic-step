import { useState } from "react";
import type { Activity } from "../_data/mock-data";
import Icon from "./Icon";

export default function SearchActivities({
  activities,
  saved,
  toggleSaved,
  openDetail,
}: {
  activities: Activity[];
  saved: (string | number)[];
  toggleSaved: (id: string | number) => void;
  openDetail: (activity: Activity) => void;
}) {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("すべて");

  const categories = [
    "すべて",
    ...Array.from(new Set(activities.map((activity) => activity.category))),
  ];

  const filtered = activities.filter((activity) => {
    const matchesKeyword =
      !keyword ||
      [
        activity.title,
        activity.category,
        activity.place,
        activity.description,
        ...activity.tags,
      ]
        .join(" ")
        .toLowerCase()
        .includes(keyword.toLowerCase());
    const matchesCategory =
      category === "すべて" || activity.category === category;
    return matchesKeyword && matchesCategory;
  });

  return (
    <section className="mx-auto min-h-[65vh] max-w-[1180px] px-5 py-16 md:px-8 md:py-20">
      <p className="eyebrow text-[#0a754a]">SEARCH</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">
        活動を探す
      </h1>
      <div className="mt-8 grid gap-3 rounded-2xl border border-[#dce3dc] bg-white p-4 md:grid-cols-[1fr_240px]">
        <label className="flex items-center gap-3 rounded-xl bg-[#f2f5ef] px-4">
          <Icon name="search" size={18} className="text-[#718079]" />
          <input
            type="search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="活動名、場所、キーワードで検索"
            className="h-12 w-full bg-transparent text-sm outline-none"
          />
        </label>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-12 rounded-xl border border-[#dce3dc] bg-white px-4 text-sm outline-none"
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <p className="mt-6 text-sm text-[#65766f]">
        <strong className="text-[#163229]">{filtered.length}件</strong>の活動
      </p>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {filtered.map((activity) => (
          <article
            key={activity.id}
            className="group cursor-pointer"
            onClick={() => openDetail(activity)}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src={activity.image}
                alt={activity.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1.5 text-[11px] font-extrabold text-[#075b3a]">
                {activity.category}
              </span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  toggleSaved(activity.id);
                }}
                className={`absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full transition ${saved.includes(activity.id) ? "bg-[#075b3a] text-white" : "bg-[#dcf26b] text-[#075b3a]"}`}
                aria-label="保存"
              >
                <Icon
                  name="bookmark"
                  size={18}
                  className={saved.includes(activity.id) ? "fill-current" : ""}
                />
              </button>
            </div>
            <h2 className="mt-4 font-serif text-xl font-semibold">
              {activity.title}
            </h2>
            <p className="mt-2 text-xs text-[#718079]">{activity.place}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
