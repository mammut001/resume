import type { Dictionary } from './dictionaries/en';
import { APP_STORE_LIVE } from './site';
import AppStoreButton from './AppStoreButton';

export default function DownloadCTA({
  dict,
  appStore,
  live = APP_STORE_LIVE,
}: {
  dict: Dictionary['download'];
  appStore: Dictionary['appStore'];
  live?: boolean;
}) {
  return (
    <section id="download" className="pa-section px-4 sm:px-6 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="pa-h2 text-balance">{dict.title}</h2>
        <p className="pa-lead mt-3">{live ? dict.subtitleLive : dict.subtitleSoon}</p>
        <div className="mt-6">
          <AppStoreButton dict={appStore} live={live} placement="download" />
        </div>
        <p className="text-sm text-(--pa-secondary) mt-6">{dict.footnote}</p>
        <p className="text-sm text-(--pa-secondary) mt-1">{dict.languageNote}</p>
      </div>
    </section>
  );
}
