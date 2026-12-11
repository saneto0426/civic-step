import type { Activity } from "../_data/mock-data";
import Icon from "./Icon";

export default function AllActivities({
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
  return (
    <section className="mx-auto min-h-[65vh] max-w-[1180px] px-5 py-16 md:px-8 md:py-20">
      <p className="eyebrow text-[#0a754a]">ALL ACTIVITIES</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">
        すべての活動
      </h1>
      <p className="mt-4 text-sm text-[#65766f]">
        データベースに登録された活動を<strong>{activities.length}件</strong>すべて表示します。
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {activities.map((activity) => (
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
