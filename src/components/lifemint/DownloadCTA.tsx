import type { Dictionary } from './dictionaries/en';
import AppStoreButton from './AppStoreButton';
import SeaCreature, { type Creature } from './SeaCreature';

const PARADE: Creature[] = ['turtle', 'clownfish', 'octopus', 'blueTang', 'jellyfish'];

export default function DownloadCTA({ dict }: { dict: Dictionary['download'] }) {
  return (
    <section id="download" className="lm-section scroll-mt-16 px-5 text-center sm:px-8">
      <div className="mx-auto flex max-w-[720px] flex-col items-center">
        <div className="flex gap-2 sm:gap-5">
          {PARADE.map((name, i) => (
            <span key={name} className="lm-bob block w-14 sm:w-20" style={{ animationDelay: `${-i * 0.9}s` }}>
              <SeaCreature name={name} />
            </span>
          ))}
        </div>
        <h2 className="lm-h2 mt-7">{dict.title}</h2>
        <p className="lm-lead mt-4">{dict.description}</p>
        <div className="mt-8">
          <AppStoreButton label={dict.appStore} />
        </div>
        <p className="mt-4 text-[15px] text-(--lm-text-tertiary)">{dict.footnote}</p>
      </div>
    </section>
  );
}
