import type { Metadata } from "next";
import Link from "next/link";

const path = "/research/gaokaotutor";
const title = "GaokaoTutor evaluation";
const description =
  "Two separate evaluations for a math tutoring prototype: when a tutor gives away the answer, and how two model configurations perform on a math benchmark.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
  twitter: { card: "summary", title, description },
};

export default function GaokaoTutorEvaluationPage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-[720px] space-y-8 px-4 py-8 text-foreground sm:px-6 sm:py-12">
      <header className="space-y-4 border-b border-border/60 pb-8">
        <Link
          href="/#projects"
          className="inline-block text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Back to portfolio projects
        </Link>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="leading-relaxed text-muted-foreground">{description}</p>
      </header>

      <section aria-labelledby="guidance" className="space-y-4">
        <h2 id="guidance" className="text-xl font-semibold tracking-tight sm:text-2xl">
          1. Tutoring without giving away the answer
        </h2>
        <p className="leading-relaxed">
          When a learner asks for a hint or help diagnosing a mistake, a tutor
          should help them take the next step without handing them the full
          solution. I used QLoRA to adapt a Spark X2.5-4B tutor for that behavior.
        </p>
        <p className="rounded-lg border border-border bg-muted/40 p-4 leading-relaxed">
          <strong>52 of 52 → 7 of 52</strong> (100% → 13.5%): responses that gave
          the full solution without being asked, before and after fine-tuning.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          This comparison covers the 52 hint and diagnosis cases within a frozen
          80-case evaluation suite. The rate measures whether the tutor revealed
          a solution, not whether its math was correct.
        </p>
      </section>

      <section aria-labelledby="accuracy" className="space-y-4 border-t border-border/60 pt-8">
        <h2 id="accuracy" className="text-xl font-semibold tracking-tight sm:text-2xl">
          2. Full-solution accuracy on GAOKAO-Bench
        </h2>
        <p className="leading-relaxed">
          In a separate experiment, I compared two inference configurations on
          497 exactly gradable questions from the 2010–2022 subset of
          GAOKAO-Bench. The 1.5B result uses the base math model, not the
          tutoring adapter.
        </p>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-muted/40 p-4">
            <dt className="font-medium">Qwen2.5-Math-1.5B base</dt>
            <dd className="mt-1 text-sm text-muted-foreground">Three-answer vote</dd>
            <dd className="mt-3 text-2xl font-semibold tabular-nums">454 / 497</dd>
          </div>
          <div className="rounded-lg border border-border bg-muted/40 p-4">
            <dt className="font-medium">Qwen3.5-4B</dt>
            <dd className="mt-1 text-sm text-muted-foreground">
              One answer with a 4,096-token budget
            </dd>
            <dd className="mt-3 text-2xl font-semibold tabular-nums">449 / 497</dd>
          </div>
        </dl>
        <p className="leading-relaxed text-muted-foreground">
          The 1.5B configuration used about 58% of the baseline&apos;s estimated
          compute on this subset, using model parameters × generated tokens as a
          proxy. That is not a measurement of wall-clock speed or cost.
          Rankings varied on the newer 2023–2024 papers, so the result does not
          establish that the smaller model is generally better.
        </p>
      </section>
    </main>
  );
}
