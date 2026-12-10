import { Section, SectionHeading } from "@/components/ui/section";
import { RESUME_DATA } from "@/data/resume-data";
import { createResumeLocale, type Lang } from "@/data/resume-locale";

export const About = ({ lang }: { lang: Lang }) => {
    const { labels, localize } = createResumeLocale(lang)
    const summary = localize(RESUME_DATA, "summary")

    return (
        <Section id="about">
            <SectionHeading>{labels.about}</SectionHeading>
            <p className="text-pretty text-base leading-relaxed text-muted-foreground">
                {summary}
            </p>
        </Section>
    );
};
