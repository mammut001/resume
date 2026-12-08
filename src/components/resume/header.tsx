"use client"

import { useEffect } from 'react';
import Link from 'next/link';
import { useResumeLocale } from '@/data/resume-locale';
import { ModeToggle } from '@/components/mode-toggle';
import AppleLogo from '@/components/photoagent/AppleLogo';
import { Button } from '@/components/ui/button';
import { useLanguageStore, type Lang } from '@/store/useLanguageStore';
import { Check, Languages } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const LANGUAGE_OPTIONS: { value: Lang; label: string; htmlLang: string; href: string }[] = [
    { value: 'english', label: 'English', htmlLang: 'en', href: '/' },
    { value: 'french', label: 'Français', htmlLang: 'fr', href: '/fr' },
    { value: 'chinese', label: '中文', htmlLang: 'zh-CN', href: '/zh' },
];

const detectBrowserLanguage = (): Lang => {
    const preferred = navigator.language.toLowerCase();
    if (preferred.startsWith('zh')) return 'chinese';
    if (preferred.startsWith('fr')) return 'french';
    return 'english';
};

export const Header = ({ hasTokenUsage, pinnedLanguage = false }: { hasTokenUsage: boolean; pinnedLanguage?: boolean }) => {
    const { labels, language } = useResumeLocale();
    const updateLanguage = useLanguageStore(state => state.updateLang);

    // The English page is the canonical one; a pinned route already has its language.
    useEffect(() => {
        if (!pinnedLanguage) updateLanguage(detectBrowserLanguage());
    }, [pinnedLanguage, updateLanguage]);

    useEffect(() => {
        const option = LANGUAGE_OPTIONS.find((item) => item.value === language);
        const root = document.documentElement;
        const previous = root.lang;
        root.lang = option?.htmlLang ?? 'en';
        return () => {
            root.lang = previous;
        };
    }, [language]);

    const navItems = [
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
                <a href="#top" className="text-lg font-bold tracking-tight">
                    DP
                </a>

                <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
                    {navItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        >
                            {item.label}
                        </a>
                    ))}
                    <Link
                        href="/apps"
                        className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                        <AppleLogo className="size-3.5 -translate-y-px" />
                        {labels.apps}
                    </Link>
                    <Link
                        href="/posts"
                        className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                        {labels.posts}
                    </Link>
                </nav>

                <div className="flex items-center gap-1">
                    <Link
                        href="/apps"
                        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
                    >
                        <AppleLogo className="size-3.5 -translate-y-px" />
                        {labels.apps}
                    </Link>
                    <Link
                        href="/posts"
                        className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
                    >
                        {labels.posts}
                    </Link>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label={labels.changeLanguage}>
                                <Languages className="size-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            {LANGUAGE_OPTIONS.map((option) => (
                                <DropdownMenuItem key={option.value} asChild>
                                    <Link
                                        href={option.href}
                                        lang={option.htmlLang}
                                        hrefLang={option.htmlLang}
                                        onClick={() => updateLanguage(option.value)}
                                        className="justify-between gap-4"
                                    >
                                        {option.label}
                                        {option.value === language ? <Check className="size-4" /> : null}
                                    </Link>
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <ModeToggle />
                </div>
            </div>
        </header>
    );
};
