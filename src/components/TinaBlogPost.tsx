import { tinaField, useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";

export default function TinaBlogPost(props: any) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const { title, description, pubDate, author, heroImage, body, tags } = data.post;

  const dateObj = new Date(pubDate);
  const formatted = !isNaN(dateObj.getTime())
    ? dateObj.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  return (
    <article className="section-sm">
      <div className="container container-narrow">
        <a href="/blog/" className="back">← Back to blog</a>

        <header className="post-head" style={{ marginBottom: '2rem' }}>
          <div className="meta" style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.5rem' }}>
            {formatted && <time dateTime={dateObj.toISOString()}>{formatted}</time>}
            {formatted && author && <span aria-hidden="true"> • </span>}
            <span>{author}</span>
          </div>
          <h1 className="post-title" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }} data-tina-field={tinaField(data.post, 'title')}>
            {title}
          </h1>
          <p className="post-desc text-black dark:text-white" style={{ fontSize: '1.125rem', marginBottom: '1rem' }} data-tina-field={tinaField(data.post, 'description')}>
            {description}
          </p>

          {tags && tags.length > 0 && (
            <ul
              className="tags"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', listStyle: 'none', padding: 0, marginBottom: '1.5rem' }}
              data-tina-field={tinaField(data.post, 'tags')}
            >
              {tags.map((t: string) => (
                <li
                  key={t}
                  className="bg-slate-200 text-slate-900 border border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
                  style={{ padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.875rem', fontWeight: 500 }}
                >
                  {t}
                </li>
              ))}
            </ul>
          )}

          {heroImage && (
            <div className="post-hero" style={{ marginTop: '1.5rem' }} data-tina-field={tinaField(data.post, 'heroImage')}>
              <img
                src={heroImage}
                alt={title || ''}
                style={{ width: '100%', height: 'auto', borderRadius: '14px', display: 'block' }}
              />
            </div>
          )}
        </header>

        <div className="prose max-w-none" data-tina-field={tinaField(data.post, 'body')}>
          <TinaMarkdown content={body} />
        </div>
      </div>
    </article>
  );
}
