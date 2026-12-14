import BlogHeader from "./BlogHeader";
import { POSTS } from "../blog/posts.generated";
import { postPath } from "../router";
import "./BlogIndex.css";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Topic filter. "Homelab" posts vs. delivery work (every other company). */
const TOPICS = [
  { key: "all", label: "All" },
  { key: "homelab", label: "Homelab" },
  { key: "delivery", label: "Delivery" },
] as const;

const topicOf = (company: string) =>
  company === "Homelab" ? "homelab" : "delivery";

/** Posts grouped by month, newest month first, like issues of a magazine. */
const ISSUES = POSTS.reduce<
  { key: string; label: string; posts: typeof POSTS }[]
>((acc, post) => {
  const key = post.date.slice(0, 7);
  const last = acc[acc.length - 1];
  if (last?.key === key) last.posts.push(post);
  else {
    const [y, m] = key.split("-");
    acc.push({ key, label: `${MONTHS[Number(m) - 1]} ${y}`, posts: [post] });
  }
  return acc;
}, []);

const LEAD =
  "Build writeups and delivery lessons. What got shipped, what it cost, and what I would not do again. Mostly Jira automation, platform migrations and a homelab that keeps finding new ways to fail.";

/** /blog. The archive as a magazine contents page: posts grouped by month,
 *  each with its entry number (oldest = 01, the same number as the post's
 *  "Запис" label). The topic filter is plain radio buttons plus CSS :has()
 *  (BlogIndex.css), so it works without JavaScript and the prerendered page
 *  needs no hydration tricks. */
function BlogIndex() {
  return (
    <>
      <BlogHeader current="index" />

      <section className="section" id="blog">
        <header className="blog-index__head">
          <span className="blog-index__mark" aria-hidden="true" />
          <h1 className="blog-index__title">Blog</h1>
          <p className="blog-index__lead">{LEAD}</p>
          <p className="blog-index__meta">
            {String(POSTS.length).padStart(2, "0")} posts · Newest first
          </p>
          <fieldset className="blog-filter">
            <legend className="blog-filter__legend">Show</legend>
            {TOPICS.map((t) => (
              <label className="blog-filter__opt" key={t.key}>
                <input
                  className="blog-filter__input"
                  type="radio"
                  name="topic"
                  value={t.key}
                  defaultChecked={t.key === "all"}
                />
                {t.label}
                <span className="blog-filter__count">
                  {t.key === "all"
                    ? POSTS.length
                    : POSTS.filter((p) => topicOf(p.company) === t.key).length}
                </span>
              </label>
            ))}
          </fieldset>
        </header>

        {ISSUES.map((issue) => (
          <section className="issue" key={issue.key}>
            <h2 className="issue__month">{issue.label}</h2>
            <ol className="blog-index">
              {issue.posts.map((post) => (
                <li
                  className="post-row"
                  key={post.slug}
                  data-topic={topicOf(post.company)}
                >
                  <a className="post-row__link" href={postPath(post.slug)}>
                    <span className="post-row__no">
                      {String(POSTS.length - POSTS.indexOf(post)).padStart(
                        2,
                        "0",
                      )}
                    </span>
                    <div className="post-row__main">
                      {/* h3 under the month's h2: the outline is issue, then post. */}
                      <h3 className="post-row__title">{post.title}</h3>
                      <span className="post-row__summary">{post.summary}</span>
                      <span className="post-row__tags">
                        <span className="tag">{post.company}</span>
                        {post.series && (
                          <span className="tag tag--series">
                            {post.series} · No. {String(post.seriesNo).padStart(2, "0")}
                          </span>
                        )}
                        <span className="tag">{post.readingTime}</span>
                      </span>
                    </div>
                    <time className="post-row__date" dateTime={post.date}>
                      {post.dateLabel}
                    </time>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </section>
    </>
  );
}

export default BlogIndex;
