import type { Dictionary } from "./dictionaries/en";
import { APP_STORE_URL } from "./site";

const SCREENSHOTS = ["01-together-home", "02-plan-detail", "03-activity", "04-privacy"] as const;
// Screenshots are 1320×2868 on the device, served at 720 px wide.
const SHOT_WIDTH = 720;
const SHOT_HEIGHT = 1564;

function shotSrc(name: string) {
  return `/dogether/screenshots/${name}.webp`;
}

export default function HomePage({ dict }: { dict: Dictionary }) {
  return (
    <>
      <section className="dg-section-hero px-6">
        <div className="mx-auto grid max-w-[1120px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] lg:gap-16">
          <div>
            <p className="dg-kicker">{dict.hero.eyebrow}</p>
            <h1 className="dg-h1 mt-4">
              {dict.hero.title}
              <br />
              {dict.hero.accent}
            </h1>
            <p className="dg-lead mt-5">{dict.hero.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="dg-btn-primary">
                {dict.hero.download}
              </a>
              <a href="#how" className="dg-link dg-focus text-sm">
                {dict.hero.how}
              </a>
            </div>
            <ul className="dg-meta mt-8">
              {dict.hero.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          </div>
          <div className="dg-frame mx-auto w-full max-w-[300px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shotSrc(SCREENSHOTS[0])}
              alt={dict.gallery.captions[0]}
              width={SHOT_WIDTH}
              height={SHOT_HEIGHT}
              className="dg-shot"
            />
          </div>
        </div>
      </section>

      <section id="templates" className="dg-section px-6">
        <div className="mx-auto max-w-[1120px]">
          <p className="dg-kicker">{dict.templates.kicker}</p>
          <h2 className="dg-h2 mt-3">{dict.templates.title}</h2>
          <p className="dg-lead mt-3 text-base">{dict.templates.intro}</p>
          <div className="dg-rows mt-10">
            {dict.templates.items.map((item) => (
              <div className="dg-row" key={item.name}>
                <div className="dg-row-head">{item.name}</div>
                <div>
                  <p className="dg-row-title">{item.title}</p>
                  <p className="dg-row-body mt-1 text-sm">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="dg-section px-6">
        <div className="mx-auto max-w-[1120px]">
          <p className="dg-kicker">{dict.features.kicker}</p>
          <h2 className="dg-h2 mt-3">{dict.features.title}</h2>
          <div className="dg-rows mt-10">
            {dict.features.items.map((item) => (
              <div className="dg-row" key={item.title}>
                <div className="dg-row-head">{item.title}</div>
                <p className="dg-row-body text-sm">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="dg-section px-6">
        <div className="mx-auto max-w-[1120px]">
          <p className="dg-kicker">{dict.how.kicker}</p>
          <h2 className="dg-h2 mt-3">{dict.how.title}</h2>
          <ol className="dg-rows mt-10">
            {dict.how.steps.map((step) => (
              <li className="dg-row" key={step.n}>
                <div className="dg-row-index">{step.n}</div>
                <div>
                  <p className="dg-row-title">{step.title}</p>
                  <p className="dg-row-body mt-1 text-sm">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="screens" className="dg-section px-6">
        <div className="mx-auto max-w-[1120px]">
          <p className="dg-kicker">{dict.gallery.kicker}</p>
          <h2 className="dg-h2 mt-3">{dict.gallery.title}</h2>
          <p className="dg-lead mt-3 text-base">{dict.gallery.note}</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SCREENSHOTS.map((name, index) => (
              <figure key={name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shotSrc(name)}
                  alt={dict.gallery.captions[index]}
                  width={SHOT_WIDTH}
                  height={SHOT_HEIGHT}
                  loading="lazy"
                  decoding="async"
                  className="dg-shot border border-(--dg-line)"
                />
                <figcaption className="dg-caption">{dict.gallery.captions[index]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="download" className="dg-section px-6">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="dg-h2">{dict.download.title}</h2>
          <p className="dg-lead mt-3 text-base">{dict.download.body}</p>
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="dg-btn-primary mt-6">
            {dict.download.button}
          </a>
        </div>
      </section>
    </>
  );
}
