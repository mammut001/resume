import type { Dictionary, FeatureId } from './dictionaries/en';

const ORDER: FeatureId[] = [
  'duplicates',
  'screenshots',
  'videos',
  'places',
  'dates',
  'albums',
  'favorites',
  'questions',
  'private',
  'similar',
  'languages',
  'siri',
];

export default function FeatureGrid({ dict }: { dict: Dictionary['features'] }) {
  return (
    <section id="features" className="pa-section px-4 sm:px-6 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto">
        <p className="pa-kicker">{dict.eyebrow}</p>
        <h2 className="pa-h2 mt-3 text-balance">{dict.title}</h2>
        <p className="pa-lead mt-3">{dict.description}</p>
        <div className="pa-rows mt-10">
          {ORDER.map((id) => (
            <div className="pa-row" key={id}>
              <h3 className="pa-row-head">{dict.items[id].title}</h3>
              <p className="pa-row-body text-sm">{dict.items[id].body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
