import type { FaqItem } from './questions';
import { pageUrl } from './site';

export const finderLocales = ['en', 'zh'] as const;
export type FinderLocale = (typeof finderLocales)[number];
export const finderPath = (lang: FinderLocale) => pageUrl(lang, '/similar-photo-finder');
export const finderDate = '2026-12-28';
export const MAX_PHOTOS = 500;

type FinderCopy = {
  metaTitle: string;
  title: string;
  lead: string;
  link: string;
  linkNote: string;
  ui: {
    choose: string;
    drop: string;
    sample: string;
    sampleNote: string;
    checking: string;
    strictness: string;
    close: string;
    loose: string;
    summary: string;
    nothing: string;
    group: string;
    keep: string;
    suggested: string;
    identical: string;
    unreadable: string;
    tooMany: string;
    copy: string;
    copied: string;
    copyFailed: string;
    reminder: string;
  };
  howTitle: string;
  how: readonly (readonly [string, string])[];
  appTitle: string;
  app: string;
  faqTitle: string;
  faq: readonly FaqItem[];
};

export const finder: Record<FinderLocale, FinderCopy> = {
  en: {
    metaTitle: 'Similar Photo Finder: free, in your browser, no upload',
    title: 'Similar photo finder',
    lead: 'Find duplicate and look-alike photos in a batch, for anyone picking the best of several shots. It is free, needs no sign-up, and compares the photos in your browser without uploading them.',
    link: 'Free tool: find similar photos in your browser',
    linkNote: 'Pick a batch of photos and see which ones look alike. No upload, no sign-up.',
    ui: {
      choose: 'Choose photos',
      drop: 'or drop up to {max} photos here',
      sample: 'Try it with 6 sample photos',
      sampleNote: 'Sample photos adapted from Wikimedia Commons (CC0).',
      checking: 'Checking photo {done} of {total}',
      strictness: 'How alike',
      close: 'Nearly the same',
      loose: 'Same scene',
      summary: '{groups} groups found in {total} photos. The photos not marked Keep add up to {size}.',
      nothing: 'No look-alikes among {total} photos. Try “Same scene” for a looser match.',
      group: 'Group {n}',
      keep: 'Keep',
      suggested: 'Suggested',
      identical: 'Identical file',
      unreadable: 'This browser could not open {n} files: {names}',
      tooMany: 'Only the first {max} photos were checked.',
      copy: 'Copy the names of the photos not marked Keep',
      copied: 'Copied {n} file names',
      copyFailed: 'The browser did not allow copying.',
      reminder: 'This page cannot delete anything. Check each photo at full size before you delete it yourself.',
    },
    howTitle: 'How it works',
    how: [
      ['It compares the picture, not the name', 'Each photo is shrunk to a small grid of brightness and color. Photos with matching grids land in one group, so a resized, re-saved, sideways or slightly brighter copy is still found.'],
      ['It suggests one to keep', 'The suggestion is the photo with the most pixels. If they tie, it is the one with the most fine detail. It cannot judge smiles or closed eyes, so you decide.'],
      ['It changes nothing', 'Your files stay as they are. You get a list of names to go through yourself.'],
    ],
    appTitle: 'To check a whole iPhone library',
    app: 'A web page only sees the photos you pick. PhotoAgent for iPhone and iPad looks through your whole library on the device, groups duplicates and similar shots, and lets you review them before deleting. Finding them is free. It needs iOS 26 or iPadOS 26.',
    faqTitle: 'Questions about the finder',
    faq: [
      { q: 'Is this similar photo finder free?', a: 'Yes, it is free, with no sign-up and no watermark. You can run it as many times as you like, with up to 500 photos each time.' },
      { q: 'Are my photos uploaded?', a: 'No. The photos are opened and compared inside your browser and are never sent to a server. The website counts page views, but it does not receive your photos, their names or the results.' },
      { q: 'Can it find photos that are similar but not identical?', a: 'Yes. “Nearly the same” finds copies, resized versions and light edits. “Same scene” is looser and catches shots from the same moment, along with more false matches. Screenshots of the same app can be grouped too, because their layout is the same.' },
      { q: 'Does it work on an iPhone?', a: 'Yes, in the browser. Tap Choose photos and select a batch from your library. For a whole library, use Duplicates in Apple Photos or an app such as PhotoAgent, because a web page cannot read your library.' },
      { q: 'Can it delete the duplicates for me?', a: 'No. A web page cannot delete files from your device. It can copy a list of file names, and you delete them in Photos, Finder or File Explorer.' },
      { q: 'Which file types can it read?', a: 'JPEG, PNG and WebP work in current browsers. HEIC photos open in Safari, but most other browsers cannot read them. Files that cannot be opened are listed after the check.' },
      { q: 'How does it choose the photo to keep?', a: 'It suggests the photo with the most pixels, then the one with the most fine detail. It does not look at faces, so check expressions and closed eyes yourself.' },
      { q: 'How many photos can I check at once?', a: 'Up to 500 at a time. Large originals take longer because every photo has to be opened on your device.' },
      { q: 'Why did it miss two photos that look alike to me?', a: 'It compares the overall layout and color. A tight crop, a tilted copy or a subject that moved across the frame can look like a different picture to it. Try “Same scene”.' },
      { q: 'How do I find duplicates in my whole iPhone library?', a: 'Open Apple Photos, then Collections, Utilities and Duplicates to merge copies Apple has found. PhotoAgent also groups similar shots that are not exact copies, and finding them is free.' },
    ],
  },
  zh: {
    metaTitle: '相似照片查找工具：免费，在浏览器里比对，不上传',
    title: '相似照片查找工具',
    lead: '从一批照片里找出重复和相似的，适合要从好几张里挑一张的人。免费，不用注册，照片只在你的浏览器里比对，不上传。',
    link: '免费工具：在浏览器里找相似照片',
    linkNote: '选一批照片，看看哪些长得像。不上传，不用注册。',
    ui: {
      choose: '选择照片',
      drop: '也可以把照片拖到这里，一次最多 {max} 张',
      sample: '用 6 张示例照片试试',
      sampleNote: '示例照片改自维基共享资源（CC0）。',
      checking: '正在检查第 {done} 张，共 {total} 张',
      strictness: '相似程度',
      close: '几乎一样',
      loose: '同一场景',
      summary: '{total} 张照片里找到 {groups} 组。没有标“保留”的照片共 {size}。',
      nothing: '{total} 张照片里没有找到相似的。可以换成“同一场景”，放宽一点再看。',
      group: '第 {n} 组',
      keep: '保留',
      suggested: '建议',
      identical: '文件完全相同',
      unreadable: '这个浏览器打不开 {n} 个文件：{names}',
      tooMany: '只检查了前 {max} 张。',
      copy: '复制没有标“保留”的文件名',
      copied: '已复制 {n} 个文件名',
      copyFailed: '浏览器不允许复制。',
      reminder: '这个网页不能删除任何照片。自己动手删之前，请先放大逐张看一遍。',
    },
    howTitle: '它是怎么比对的',
    how: [
      ['比的是画面，不是文件名', '每张照片会缩成一个小格子图，只留明暗和颜色。格子图接近的照片归到一组，所以改过尺寸、重新保存过、横竖转过或稍微调亮的副本也能找到。'],
      ['每组建议保留一张', '优先建议像素最多的那张，像素一样时选细节最多的。它看不出笑没笑、有没有闭眼，最后由你决定。'],
      ['不改动任何文件', '你的照片原样不动，你会得到一份文件名清单，自己去处理。'],
    ],
    appTitle: '想检查整个 iPhone 相册',
    app: '网页只能看到你选中的照片。iPhone 和 iPad 上的 PhotoAgent 会在设备本机查看整个图库，把重复和相似的照片分好组，核对后再删。查找免费，需要 iOS 26 或 iPadOS 26。',
    faqTitle: '关于这个工具的问题',
    faq: [
      { q: '这个相似照片查找工具免费吗？', a: '免费，不用注册，也没有水印。次数不限，每次最多 500 张。' },
      { q: '我的照片会被上传吗？', a: '不会。照片在你的浏览器里打开和比对，不会发到任何服务器。网站会统计页面访问量，但收不到你的照片、文件名和结果。' },
      { q: '不完全一样、只是相似的照片能找到吗？', a: '能。“几乎一样”会找出副本、改过尺寸和轻微修过的照片。“同一场景”更宽松，能找到同一时刻拍的几张，误判也会多一些。同一个 App 的截图版面相同，也可能归到一组。' },
      { q: '在 iPhone 上能用吗？', a: '能，用浏览器打开就行。点“选择照片”，从图库里选一批。网页读不到整个图库，想查全部照片，可以用苹果“照片”里的重复项目，或 PhotoAgent 这类 App。' },
      { q: '它能帮我删掉重复照片吗？', a: '不能，网页无法删除你设备上的文件。你可以复制文件名清单，再到“照片”、访达或文件资源管理器里删除。' },
      { q: '支持哪些格式？', a: '常见浏览器都能读 JPEG、PNG 和 WebP。HEIC 照片在 Safari 里能打开，其他浏览器大多不行。打不开的文件会在检查后列出来。' },
      { q: '它怎么决定建议保留哪一张？', a: '先看像素，多的优先；一样时选细节最多的。它不识别人脸，表情和有没有闭眼要你自己看。' },
      { q: '一次能检查多少张？', a: '最多 500 张。原图越大越慢，因为每张都要在你的设备上打开。' },
      { q: '为什么两张看着很像，它却没找到？', a: '它比的是整体构图和颜色。裁得很多、斜着转过，或主体在画面里移动较大时，会被当成不同的照片。可以换成“同一场景”再试。' },
      { q: '怎样查找整个 iPhone 图库里的重复照片？', a: '打开苹果“照片”，在“精选集”的“更多项目”里找到“重复项目”，可以合并系统找到的副本。PhotoAgent 还会把不完全相同的相似照片分组，查找免费。' },
    ],
  },
};
