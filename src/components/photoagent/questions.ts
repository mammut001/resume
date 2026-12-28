import { APP_STORE_NAME, type Locale } from './site';
import { priceFor } from './prices';

export type FaqItem = { q: string; a: string };

const us = priceFor('en');

/** The home page questions. Prices are the US ones; keep the daily limit in step with dictionaries/*.ts. */
export const homeFaq: Partial<Record<Locale, { title: string; items: readonly FaqItem[] }>> = {
  en: {
    title: 'Common questions',
    items: [
      { q: 'Is PhotoAgent free?', a: 'Yes, PhotoAgent is free to download, and searching, viewing and finding duplicates are free without a limit. Deleting, adding to albums, favoriting and hiding are free for 5 photos a day in total.' },
      { q: 'How much is PhotoAgent Pro?', a: `In the US, Pro is ${us.yearly} a year with a 7-day free trial for new subscribers, or ${us.lifetime} once. There is no weekly subscription. Prices differ by country.` },
      { q: 'Does PhotoAgent upload my photos?', a: 'No. Photos are analyzed on your iPhone or iPad and are never uploaded, and there is no account. To show street and landmark names, the location of a photo can be sent to Apple Maps. You can turn that off in Settings.' },
      { q: 'How is PhotoAgent different from Apple Photos?', a: 'PhotoAgent lets you describe a batch in one sentence, review it, then delete it or save it as an album. Apple Photos already searches and merges duplicates, so start there if that covers what you need.' },
      { q: 'Which devices does PhotoAgent work on?', a: 'PhotoAgent needs an iPhone with iOS 26 or an iPad with iPadOS 26, or later. There is no Android or Windows version.' },
      { q: 'Why are some photos missing from the results?', a: 'The first analysis is probably still running. It continues while the app is open, and in the background while the device charges. Also check which photos you allowed PhotoAgent to read.' },
      { q: 'Can PhotoAgent delete photos by itself?', a: 'No. You choose the photos, confirm in PhotoAgent, then confirm again in the iOS prompt. Deleted photos stay in Recently Deleted for 30 days.' },
      { q: 'What happens to Vault photos if I delete the app?', a: 'They are deleted with the app, because Vault photos are encrypted and kept only on that device. Only an encrypted device backup would still hold them, so move them back to Photos first.' },
      { q: 'What is PhotoAgent called on the App Store?', a: `It is listed as “${APP_STORE_NAME}”.` },
    ],
  },
  zh: {
    title: '常见问题',
    items: [
      { q: 'PhotoAgent 免费吗？', a: '下载免费，搜索、查看和查找重复照片也免费，不限次数。删除、加入相册、收藏和隐藏每天合计免费 5 张。' },
      { q: 'PhotoAgent Pro 多少钱？', a: `美区价格是每年 ${us.yearly}，新订阅可免费试用 7 天；也可以一次买断，${us.lifetime}。没有周订阅，各地区价格不同。` },
      { q: 'PhotoAgent 会上传我的照片吗？', a: '不会。照片在 iPhone 或 iPad 本机分析，从不上传，也不用注册账号。为了显示街道和地标名称，照片的位置可能会发给 Apple 地图，可以在设置里关闭。' },
      { q: 'PhotoAgent 和苹果自带的“照片”有什么不同？', a: 'PhotoAgent 可以用一句话筛出一批照片，核对后再删除或存成相册。苹果“照片”本身就能搜索和合并重复项，如果够用，先用它就好。' },
      { q: 'PhotoAgent 支持哪些设备？', a: '需要 iOS 26 或更高版本的 iPhone，或 iPadOS 26 或更高版本的 iPad。没有安卓版和 Windows 版。' },
      { q: '为什么有些照片搜不到？', a: '多半是首次分析还没做完。打开 App 时会继续分析，设备充电时也会在后台进行。另外请检查你允许 PhotoAgent 读取哪些照片。' },
      { q: 'PhotoAgent 会自己删照片吗？', a: '不会。照片由你来选，先在 PhotoAgent 里确认，再在 iOS 的提示里确认一次。删掉的照片会在“最近删除”里保留 30 天。' },
      { q: '删掉 App 后，保险箱里的照片还在吗？', a: '会随 App 一起删除，因为保险箱的照片加密后只存在这台设备上。除了加密的设备备份，别处没有副本，所以请先把它们移回“照片”。' },
      { q: '在 App Store 里叫什么名字？', a: `叫“${APP_STORE_NAME}”。` },
    ],
  },
};

export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
