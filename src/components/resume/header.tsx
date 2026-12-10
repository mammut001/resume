import Link from 'next/link';

import { createResumeLocale, type Lang } from '@/data/resume-locale';
import { ModeToggle } from '@/components/mode-toggle';
import { LanguageMenu } from '@/components/resume/language-menu';
import { SectionMenu } from '@/components/resume/section-menu';
import AppleLogo from '@/components/photoagent/AppleLogo';

const navLinkClass =
    'rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground';

export const Header = ({ lang, hasTokenUsage }: { lang: Lang; hasTokenUsage: boolean }) => {
    const { labels } = createResumeLocale(lang);

    const sectionItems = [
        { href: '#about', label: labels.about },
        { href: '#experience', label: labels.workExperience },
        { href: '#projects', label: labels.projects },
        { href: '#education', label: labels.education },
        { href: '#skills', label: labels.skills },
        ...(hasTokenUsage ? [{ href: '#ai-usage', label: labels.aiUsage }] : []),
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60 print:hidden">
            <div className="mx-auto flex h-14 max-w-(--breakpoint-lg) items-center justify-between gap-4 px-4 md:px-16">
                <div className="flex items-center gap-1">
                    <a href="#top" className="text-lg font-bold tracking-tight">
                        DP
                    </a>
                    <SectionMenu label={labels.sections} items={sectionItems} />
                </div>

                <nav aria-label={labels.sections} className="hidden items-center gap-1 md:flex">
                    {sectionItems.map((item) => (
                        <a key={item.href} href={item.href} className={navLinkClass}>
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-1">
                    <Link href="/apps" className={`inline-flex items-center gap-1 ${navLinkClass}`}>
                        <AppleLogo className="size-3.5 -translate-y-px" />
                        {labels.apps}
                    </Link>
                    <Link href="/posts" className={navLinkClass}>
                        {labels.posts}
                    </Link>
                    <LanguageMenu lang={lang} label={labels.changeLanguage} />
                    <ModeToggle label={labels.toggleTheme} />
                </div>
            </div>
        </header>
    );
};
