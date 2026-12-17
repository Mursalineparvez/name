import { useState } from 'react';
import { ArrowRight, BookOpen, Clock, X } from 'lucide-react';
import {
  BLOG_ARTICLES,
  type BlogArticle,
  type PageRoute,
} from '../data/bdjsoData';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { SectionEyebrow } from './MotionPrimitives';

export function BlogSection({
  compact = false,
  onNavigate,
}: {
  compact?: boolean;
  onNavigate?: (route: PageRoute) => void;
}) {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [topicFilter, setTopicFilter] = useState<string>('All');

  const topics = ['All', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.topic)))];
  const visibleArticles = BLOG_ARTICLES.filter((post) =>
    topicFilter === 'All' ? true : post.topic === topicFilter,
  ).slice(0, compact ? 3 : BLOG_ARTICLES.length);

  return (
    <section
      id="blog"
      className="relative border-b border-border bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow number="07" label="From the blog" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Latest <span className="text-gradient">stories</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="max-w-md text-sm text-muted-foreground">
              <WriteText
                text="Study guides, National Camp behind-the-scenes dispatches, grassroots school olympiads, and updates on Bangladesh’s IJSO squads."
                msPerChar={18}
              />
            </p>
            {compact && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <span>All {BLOG_ARTICLES.length} Articles</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {!compact && (
          <div className="mt-8 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setTopicFilter(topic)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  topicFilter === topic
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleArticles.map((post, idx) => (
            <SelectItem key={`${topicFilter}-${post.id}`} immediate={!compact && idx < 3}>
              <div className="group lift flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
                <div className="relative aspect-video overflow-hidden">
                  <GuccImage
                    src={post.imageUrl}
                    fallbackSrc={post.fallbackImage}
                    alt={post.title}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                    {post.topic}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-primary">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-foreground">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                    <span className="text-xs font-medium text-muted-foreground">
                      {post.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(post)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Read Story</span>
                    </button>
                  </div>
                </div>
              </div>
            </SelectItem>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <article
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {activeArticle.topic} · {activeArticle.date}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl">
                  {activeArticle.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {activeArticle.author} — {activeArticle.authorRole}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 aspect-video overflow-hidden rounded-2xl border border-border">
              <GuccImage
                src={activeArticle.imageUrl}
                fallbackSrc={activeArticle.fallbackImage}
                alt={activeArticle.title}
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              {activeArticle.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
