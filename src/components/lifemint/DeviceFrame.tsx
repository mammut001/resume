import Image from 'next/image';
import { phoneShot, watchShot, type PhoneShot, type WatchShot } from './assets';
import type { Locale } from './site';

// The screenshots are small WebP files already, served as they are (unoptimized). The frame around them is flat, like the app.
export default function PhoneScreenshot({ shot, lang, alt, priority = false }: { shot: PhoneShot; lang: Locale; alt: string; priority?: boolean }) {
  return (
    <div className="lm-frame">
      <Image src={phoneShot(shot, lang)} alt={alt} width={780} height={1696} unoptimized priority={priority} />
    </div>
  );
}

export function WatchScreenshot({ shot, lang, alt }: { shot: WatchShot; lang: Locale; alt: string }) {
  return (
    <div className="lm-watch">
      <Image src={watchShot(shot, lang)} alt={alt} width={416} height={496} unoptimized />
    </div>
  );
}
