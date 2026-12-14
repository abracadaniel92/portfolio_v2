import BlogHeader from "./BlogHeader";
import { POSTS } from "../blog/posts.generated";
import { postPath } from "../router";
import type { Post } from "../blog/types";
import "./BlogPost.css";

/** /blog/:slug. `post.html` is rendered from markdown at build time by
 *  scripts/build-blog.mjs, so nothing parses markdown in the browser. The
 *  source is this repo's own blog/*.md, and raw HTML in it is escaped there.
 *
 *  Three columns on a wide screen: contents index, prose, spec rail. The prose
 *  stays at a readable measure and the rails carry the width instead of the
 *  page ending in dead space. Everything stacks below 1080px. */
function BlogPost({ post }: { post: Post }) {
  const i = POSTS.findIndex((p) => p.slug === post.slug);
  const newer = i > 0 ? POSTS[i - 1] : undefined;
  const older = i < POSTS.length - 1 ? POSTS[i + 1] : undefined;
  // Entry number in publishing order, oldest = 01.
  const entry = String(POSTS.length - i).padStart(2, "0");
  // The rest of this post's series, oldest first.
  const series = post.series
    ? POSTS.filter((p) => p.series === post.series).reverse()
    : [];

  return (
    <>
      <BlogHeader current="post" />

      <article className="section post">
        <header className="post__head">
          <span className="post__mark" aria-hidden="true" />
          <span className="seal post__head-seal" aria-hidden="true">
            ⰃⰏ
          </span>
          <span className="post__cyr" lang="mk" aria-hidden="true">
            Блог · Запис <span className="post__cyr-no">{entry}</span>
          </span>
          {post.series && (
            <p className="post__series">
              {post.series} · No. {String(post.seriesNo).padStart(2, "0")}
            </p>
          )}
          <h1 className="post__title">{post.title}</h1>
          <p className="post__summary">{post.summary}</p>
        </header>

        <div className="post__layout">
          {post.headings.length > 0 && (
            <nav className="post__contents" aria-label="On this page">
              <p className="post__rail-label">Contents</p>
              <ol>
                {post.headings.map((h, n) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>
                      <span className="post__contents-no" aria-hidden="true">
                        {String(n + 1).padStart(2, "0")}
                      </span>
                      <span>{h.text}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="post__main">
            <div
              className="post__body"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
            {series.length > 1 && (
              <nav className="post__series-list" aria-label={post.series!}>
                <p className="post__rail-label">{post.series}: the series</p>
                <ol>
                  {series.map((p) => (
                    <li key={p.slug}>
                      <span className="post__contents-no">
                        {String(p.seriesNo).padStart(2, "0")}
                      </span>
                      {p.slug === post.slug ? (
                        <span aria-current="page">{p.title}</span>
                      ) : (
                        <a href={postPath(p.slug)}>{p.title}</a>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <span className="seal post__seal" aria-hidden="true">
              ⰃⰏ
            </span>
          </div>

          <aside className="post__spec">
            <p className="post__rail-label">Filed</p>
            <dl>
              <div>
                <dt>Published</dt>
                <dd>
                  <time dateTime={post.date}>{post.dateLabel}</time>
                </dd>
              </div>
              <div>
                <dt>Context</dt>
                <dd>{post.company}</dd>
              </div>
              <div>
                <dt>Reading</dt>
                <dd>{post.readingTime}</dd>
              </div>
            </dl>
            <a className="post__spec-link" href="/blog">
              All posts →
            </a>
          </aside>
        </div>

        <nav className="post__nav" aria-label="More posts">
          {newer && (
            <a className="post__nav-link" href={postPath(newer.slug)}>
              <span className="post__nav-label">← Newer</span>
              <span className="post__nav-title">{newer.title}</span>
            </a>
          )}
          {older && (
            <a
              className="post__nav-link post__nav-link--older"
              href={postPath(older.slug)}
            >
              <span className="post__nav-label">Older →</span>
              <span className="post__nav-title">{older.title}</span>
            </a>
          )}
        </nav>
      </article>
    </>
  );
}

export default BlogPost;
