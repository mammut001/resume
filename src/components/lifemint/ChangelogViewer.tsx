import type { Dictionary } from './dictionaries/en';
import { HREFLANG, type Locale } from './site';
import changelog from './changelog.json';

type ChangelogViewerProps = {
    dict: Dictionary['changelogPage'];
    lang: Locale;
};

type Release = {
    id: number;
    name: string;
    tag_name: string;
    published_at: string;
    body: string;
    localized_bodies?: Partial<Record<Locale, string>>;
    html_url: string;
};

type Commit = {
    sha: string;
    commit: {
        message: string;
        author: {
            name: string;
            date: string;
        };
    };
    html_url: string;
};

/**
 * The release notes, from changelog.json (the standalone site's scripts/generate-changelog.js output, copied here as
 * data). The source fetched the file in the browser; here it is rendered with the page, so there is no loading state.
 */
export default function ChangelogViewer({ dict, lang }: ChangelogViewerProps) {
    const data = changelog as (Release | Commit)[];
    const type: 'releases' | 'commits' = data.length > 0 && !('tag_name' in data[0]) ? 'commits' : 'releases';

    // In the page's language, and in UTC, so the server's markup does not depend on where it is built.
    const dateFormatter = new Intl.DateTimeFormat(HREFLANG[lang], {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    });

    const formatDate = (dateString: string) => {
        return dateFormatter.format(new Date(dateString));
    };

    return (
        <div className="w-full max-w-4xl mx-auto px-6 py-12">
            <div className="space-y-8">
                <div>
                    <h1 className="lm-h1">{dict.title}</h1>
                    <p className="lm-lead mt-2">{dict.description}</p>
                </div>

                <div className="min-h-[400px]">
                    {data.length === 0 ? (
                        <p className="py-12 text-sm text-(--lm-text-tertiary)">
                            {dict.noReleases}
                        </p>
                    ) : (
                        <div>
                            <p className="lm-kicker border-b border-(--lm-border) pb-4">
                                {type === 'releases' ? dict.releases : dict.commits}
                            </p>

                            {data.map((item) => {
                                const isRelease = type === 'releases';
                                const release = item as Release;
                                const commit = item as Commit;
                                const date = isRelease ? release.published_at : commit.commit.author.date;

                                return (
                                    <article
                                        key={isRelease ? release.id : commit.sha}
                                        className="border-b border-(--lm-border) py-6"
                                    >
                                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                                            {isRelease ? (
                                                <h2 className="lm-row-title text-lg">
                                                    {release.name || release.tag_name}
                                                </h2>
                                            ) : (
                                                <h2 className="lm-row-title font-mono text-sm break-all">
                                                    {commit.commit.message.split('\n')[0]}
                                                </h2>
                                            )}
                                            <time dateTime={date} className="text-sm text-(--lm-text-tertiary)">
                                                {formatDate(date)}
                                            </time>
                                        </div>

                                        {isRelease ? (
                                            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed whitespace-pre-wrap text-(--lm-text-secondary)">
                                                {release.localized_bodies?.[lang] ?? release.body}
                                            </p>
                                        ) : (
                                            <>
                                                {commit.commit.message.split('\n').length > 1 && (
                                                    <p className="mt-2 max-w-[62ch] text-xs text-(--lm-text-tertiary) line-clamp-2">
                                                        {commit.commit.message.split('\n').slice(1).join(' ')}
                                                    </p>
                                                )}
                                                <p className="mt-2 text-xs text-(--lm-text-tertiary)">
                                                    <span className="text-(--lm-text-secondary)">
                                                        {commit.commit.author.name}
                                                    </span>
                                                    {' · '}
                                                    <span className="font-mono">{commit.sha.substring(0, 7)}</span>
                                                </p>
                                            </>
                                        )}

                                        <a
                                            href={item.html_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-3 inline-block text-sm text-(--lm-brand-text) underline underline-offset-4"
                                        >
                                            {dict.viewOnAppStore}
                                        </a>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
