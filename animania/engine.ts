export type Show = {
  id: number;
  title: string;
  alias: string;
  year: number;
  kind: string;
  score: number;
  tags: string[];
};
export type History = Record<number, number>;
export function rank(
  all: Show[],
  ratings: History,
  pairs: Record<string, number>,
) {
  const seeds = all.filter((a) => ratings[a.id] > 0);
  return all
    .filter((a) => !ratings[a.id])
    .map((a) => {
      let value = 0,
        best = 0,
        why = "";
      for (const b of seeds) {
        const common = a.tags.filter((t) => b.tags.includes(t));
        const content =
          common.length / Math.sqrt(a.tags.length * b.tags.length);
        const cf =
          pairs[[Math.min(a.id, b.id), Math.max(a.id, b.id)].join("-")];
        const weight = (ratings[b.id] - 5.5) / 4.5;
        const contribution =
          weight * (cf === undefined ? content : 0.55 * content + 0.45 * cf);
        value += contribution;
        if (contribution > best) {
          best = contribution;
          why = "Because you liked " + b.title;
        }
      }
      return { ...a, value, why: why || "Catalogue pick" };
    })
    .sort((a, b) => b.value - a.value || b.score - a.score || a.id - b.id);
}
