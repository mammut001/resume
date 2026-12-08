import Image from 'next/image';
import { screenshots } from './assets';

interface PhoneScreenshotProps {
  src: keyof typeof screenshots.iphone;
  alt?: string;
  className?: string;
  priority?: boolean;
}

// The screenshots are small WebP files already, served as they are (unoptimized): the layout relies on their natural
// 720 px width, as on the standalone site. The frame around them is flat (lm-frame), with no drop shadow.
export default function PhoneScreenshot({ src, alt = '', className = '', priority = false }: PhoneScreenshotProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="aspect-9/19.5 lm-frame overflow-hidden">
        <Image
          src={screenshots.iphone[src]}
          alt={alt}
          width={720}
          height={1560}
          unoptimized
          priority={priority}
          className="h-full w-full rounded-[28px] object-cover"
        />
      </div>
    </div>
  );
}

interface WatchScreenshotProps {
  src: keyof typeof screenshots.watch;
  alt?: string;
  className?: string;
}

export function WatchScreenshot({ src, alt = '', className = '' }: WatchScreenshotProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="lm-frame w-[90px] overflow-hidden rounded-[1.6rem] p-1.5 sm:w-[100px] lg:w-[110px] lg:rounded-[1.8rem]">
        <Image
          src={screenshots.watch[src]}
          alt={alt}
          width={416}
          height={496}
          unoptimized
          className="h-full w-full rounded-[1.1rem] object-cover"
        />
      </div>
    </div>
  );
}

interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
}

export function PhoneFrame({ children, className = '' }: PhoneFrameProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="aspect-9/19.5 lm-frame">
        <div className="h-full w-full overflow-hidden rounded-[28px] bg-(--lm-surface)">{children}</div>
      </div>
    </div>
  );
}
