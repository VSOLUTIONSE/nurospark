/** Long-form content copied from nurospark.com. Each course outline and article is its own file, loaded only when its page is opened. */
export type Block = ["h" | "p" | "li", string];
export type CourseContent = { intro: string; fee: string; duration: string; eligibility: string; mode: string; language: string; overview: Block[]; modules: { title: string; blocks: Block[] }[] };
export type ArticleContent = { blocks: Block[] };

const courseFiles = import.meta.glob<CourseContent>("../content/courses/*.json", { import: "default" });
const articleFiles = import.meta.glob<ArticleContent>("../content/articles/*.json", { import: "default" });

export async function loadCourse(slug: string): Promise<CourseContent | null> {
  const load = courseFiles[`../content/courses/${slug}.json`];
  return load ? load() : null;
}

export async function loadArticle(slug: string): Promise<ArticleContent | null> {
  const load = articleFiles[`../content/articles/${slug}.json`];
  return load ? load() : null;
}

/** Splits a title into its ink part and its dimmed part for two-tone headings. */
export function twoTone(title: string): [string, string] {
  const at = title.indexOf(" in ");
  if (at > 0) return [title.slice(0, at + 3), title.slice(at + 4)];
  const space = title.indexOf(" ");
  return space > 0 ? [title.slice(0, space), title.slice(space + 1)] : [title, ""];
}
