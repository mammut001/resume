import { pageUrl } from './site';

export type GuideLanguage = 'en' | 'zh';
export const guidePath = (slug: string, lang: GuideLanguage = 'en') => pageUrl(lang, '/guides/' + slug);

export const guides = [
  {
    slug: 'iphone-photo-organizer',
    title: 'Which photo organizer should I use on my iPhone?',
    answer:
      'If you already know which album holds a picture, start there. Try PhotoAgent on iOS 26 or later when you remember a scene, need to compare similar shots or want to clear out old screenshots.',
    shot: 'results',
    steps: [
      [
        'Find a photo without sorting the whole library',
        'Try a trip you remember. Search for “photos in Tokyo”, then add “in March 2016”. In our eight-photo travel sample, the second search keeps three Tokyo photos and drops a fourth taken in April 2014. If your own copy has no location, try the month alone.',
      ],
      [
        'Choose between similar shots',
        'Open one photo and tap More Like This. Check faces and focus at full size. If you just want a shortlist for an album, mark your favorites and keep the originals.',
      ],
      [
        'Clear space without losing receipts',
        'Search for “screenshots older than a year”. Review the dates and set aside tickets and receipts. If space is the priority, check large videos before spending time on dozens of small screenshots.',
      ],
    ],
    question: 'Do I need a subscription to try this?',
    tip: 'Search, viewing and duplicate suggestions are free. You can change up to five photos a day across deleting, adding to albums, marking favorites and hiding. For larger batches, Pro offers a yearly subscription or a one-time lifetime purchase.',
  },
  {
    slug: 'siri-photo-shortcuts',
    title: 'How do I search iPhone photos with Siri and Shortcuts?',
    answer:
      'Say “Hey Siri, ask PhotoAgent” and tell Siri what to find, such as “photos in Tokyo in March 2016”. For a recurring task, use one of the built-in shortcuts below. Each opens PhotoAgent so you can review the results.',
    shot: 'home',
    steps: [
      [
        'Try a search in PhotoAgent first',
        'Allow access to the photos you want to search and wait for indexing. If Siri misses a name or date, open Ask PhotoAgent in Shortcuts and enter the request there.',
      ],
      [
        '“Clean up old screenshots with PhotoAgent”',
        'Clean Up Old Screenshots finds screenshots older than one year. Check the dates and set aside receipts and tickets before selecting anything to delete.',
      ],
      [
        '“Find duplicates with PhotoAgent”',
        'Find Duplicates can include similar shots. Zoom in to check faces and focus before deciding which ones to keep.',
      ],
      [
        '“Find large videos with PhotoAgent”',
        'Find Large Videos lets you review space taken up by videos. Play a clip before deciding whether to remove it.',
      ],
    ],
    question: 'Can Siri delete the matches while my phone is locked?',
    tip: 'The PhotoAgent shortcut starts a search. Deleting requires confirmation in the app. Siri and the microphone inside PhotoAgent use different voice interfaces. Siri availability depends on your device settings.',
  },
  {
    slug: 'offline-photo-organizer',
    title: 'What can I search in PhotoAgent without an internet connection?',
    answer:
      'PhotoAgent analyzes photos on your iPhone. Start with a photo already stored on the phone and an index that has finished processing. A cloud-only original or an optional model may still need a download.',
    shot: 'settings',
    steps: [
      [
        'Make a small comparison',
        'Pick a photo stored locally and a screenshot. Type a request such as “screenshots” and note the matches. Check that the app has permission to read both items.',
      ],
      [
        'Repeat while disconnected',
        'When convenient, disconnect from Wi-Fi and cellular data. Repeat the same typed search. Open a thumbnail to check whether the full image is available, then reconnect.',
      ],
      [
        'Check what changed',
        'A match in the index does not guarantee the original is on your phone. iCloud Photos may need to retrieve it. Optional analysis models and first-time speech resources can also require a connection.',
      ],
    ],
    question: 'Does a place search send my photos to a server?',
    tip: 'PhotoAgent does not upload your photos. To look up street or landmark names, Apple Maps can receive an approximate location. You can turn this lookup off in Settings.',
  },
  {
    slug: 'natural-language-photo-search',
    title: 'How do I find an iPhone photo when I only remember a detail?',
    answer:
      'Start with the detail you remember. In PhotoAgent, type or say “dog at the beach” and check the matches before adding a place or date.',
    shot: 'results',
    steps: [
      [
        'Describe one thing',
        'Try “dog” first. If there are hundreds of results, add the setting, such as “dog at the beach”. Leave out details you are guessing about.',
      ],
      [
        'Narrow by time or place',
        'For a trip, try “photos from Tokyo last spring”. If the photo is missing, remove the location. A saved copy may have no location information.',
      ],
      [
        'Use a near match',
        'Open a close result and tap More Like This. This is useful when you remember the scene better than the words to describe it.',
      ],
    ],
    question: 'Why do I only see a few results?',
    tip: 'Check which photos you allowed PhotoAgent to access. If indexing is still in progress, wait for more photos to be ready and repeat the search. Basic search works without the optional models.',
  },
  {
    slug: 'delete-old-screenshots',
    title: 'How do I clean up iPhone screenshots older than a year?',
    answer:
      'Search for “screenshots older than a year” in PhotoAgent. The age filter uses 365 days from the time of your search. Review the dates and keep receipts, tickets and messages you may still need before deleting a batch.',
    shot: 'review',
    steps: [
      [
        'Check the cutoff',
        'Open a few matches near the one-year mark. If the results look unexpected, try “all screenshots” and check the dates before narrowing the search.',
      ],
      [
        'Set aside important records',
        'Review small text at full size. Remove anything you want to keep from the deletion selection. Adding a photo to an album does not make a backup.',
      ],
      [
        'Check the batch twice',
        'Start with a few obvious throwaways. Read the item count and space estimate in PhotoAgent, then review the iOS confirmation before approving the deletion.',
      ],
    ],
    question: 'What if I accidentally include a receipt?',
    tip: 'Cancel before confirming and adjust your selection. If you already deleted it, check Recently Deleted in Photos before emptying anything.',
  },
  {
    slug: 'compare-similar-photos',
    title: 'How do I choose the best of several similar iPhone photos?',
    answer:
      'Open the duplicate suggestions in PhotoAgent and compare each group. The suggested best shot is a starting point. You choose which pictures to keep.',
    shot: 'duplicates',
    steps: [
      [
        'Start with one group',
        'Search for “duplicates”. For a burst of slightly different poses, open one picture and use More Like This to look for related shots.',
      ],
      [
        'Compare the details',
        'Open the pictures at full size. Check eyes, focus and framing. Keep both versions if one is an edit or captures a different moment.',
      ],
      [
        'Review what will go',
        'Use the option to select all but the best shot only after checking the suggested keeper. Deselect any extra favorites and check the final count before confirming.',
      ],
    ],
    question: 'Will similar pictures disappear automatically?',
    tip: 'No. Similarity results are suggestions. You can inspect the whole group and leave your library unchanged.',
  },
  {
    slug: 'private-photo-search',
    title: 'Can I search my iPhone photos without uploading them to an AI service?',
    answer:
      'Yes. PhotoAgent analyzes photos on your iPhone and does not require an account. You can type a search directly in the app without sharing a photo in a chat.',
    shot: 'settings',
    steps: [
      [
        'Choose what to share with the app',
        'Start with a small selection of photos if you want to test access first. Search results can only include items PhotoAgent can read.',
      ],
      [
        'Try a local search',
        'Type “receipts” and inspect the matches. For screenshots, text recognition runs on your device. There is no need to paste a receipt or its contents into an external service.',
      ],
      [
        'Check optional downloads',
        'Basic search works without the optional search models. If you enable them, allow time for the model downloads and indexing before trying a more detailed description.',
      ],
    ],
    question: 'Does on-device analysis mean I never need a connection?',
    tip: 'No. Apple may download a model, and iCloud Photos may need to fetch a copy of an image that is not stored locally. PhotoAgent does not control your iCloud sync settings.',
  },
  {
    slug: 'find-large-videos',
    title: 'How can I find large videos taking up space on my iPhone?',
    answer:
      'Use the large videos cleanup in PhotoAgent to review recordings and estimate the size of a selection before deleting anything.',
    shot: 'confirm',
    steps: [
      [
        'Look for recordings you recognize',
        'Start with large videos. Look for old screen recordings, repeated takes or clips you already exported.',
      ],
      [
        'Check the whole clip',
        'Play the beginning and end before deciding. If you need a copy, verify that the separate backup opens and plays before deleting the library item.',
      ],
      [
        'Compare the estimate',
        'Select one or two clips and read the size at confirmation. Cancel to change the batch. If you use iCloud Photos, remember that deletions can sync to your other devices.',
      ],
    ],
    question: 'Why might the free space change by less than the estimate?',
    tip: 'The selected files may only be partly stored on your phone. Deleted items can also remain in Recently Deleted. Check iPhone Storage before deciding whether to remove more.',
  },
] as const;

export const chineseGuides = {
  'iphone-photo-organizer': {
    title: 'iPhone 照片管理软件怎么选？',
    answer: '如果记得照片放在哪个相簿，直接打开相簿最快。如果只记得画面、想从连拍里挑出一张，或需要批量清理旧截图，可以在 iOS 26 或更高版本上试试 PhotoAgent。',
    steps: [
      [
        '找旅行照，先试一个记得住的地点',
        '先搜“东京的照片”，再搜“2016 年 3 月在东京拍的照片”。在我们的 8 张旅行样本里，东京的照片从 4 张缩小到 3 张，排除了 2014 年 4 月拍的那张。如果自己的照片没有位置信息，可以只搜年月。',
      ],
      [
        '从连拍里选一张，放大看细节',
        '打开一张照片，查找相似照片，放大看看人脸表情和对焦。如果只是想挑几张放进相簿，可以先收藏喜欢的，保留其他原片。',
      ],
      [
        '清理空间，先看哪些文件占得多',
        '搜“一年前的截图”，检查日期，留下票据和凭证。如果主要目的是腾空间，先看看大视频，可能比逐张筛选几十张截图更省时间。',
      ],
    ],
    question: '需要订阅才能试吗？',
    tip: '搜索、查看照片和查找重复项都免费。删除、加入相簿、收藏和隐藏共用每天 5 张的免费额度。需要一次处理更多照片时，专业版提供年订阅和一次性买断。',
  },
  'natural-language-photo-search': {
    title: '只记得一个细节，怎么在 iPhone 上找照片？',
    answer: '打开 PhotoAgent，输入或说出“海边的狗”。如果只记得大概时间，可以先搜“狗”，再用日期缩小范围。',
    steps: [
      ['先说最确定的细节', '从一个主体开始。如果搜“猫”找到太多照片，试试“2025 年的猫”。'],
      [
        '再加地点或时间',
        '试试“去年春天在东京拍的照片”。如果没找到，去掉地点再搜一次。保存的副本可能没有位置。',
      ],
      ['用相近的照片继续找', '打开最像的一张，使用查找相似照片的功能。即使记不清描述，也可以从画面入手。'],
    ],
    question: '为什么刚装好时搜出的照片很少？',
    tip: '先检查授权范围。若照片还在建立索引，等更多照片就绪后再试。基础搜索不需要下载可选模型。',
  },
  'delete-old-screenshots': {
    title: '怎样找出 iPhone 上一年前的截图，确认后再删？',
    answer:
      '在 PhotoAgent 输入“一年前的截图”。筛选从搜索时刻往前推 365 天，和“去年拍的截图”范围不同。你可以只看结果，不执行删除。',
    steps: [
      ['对比两次搜索', '先搜“截图”，再搜“一年前的截图”。打开接近分界日期的图片，核对拍摄时间。'],
      ['检查要保留的记录', '放大查看收据、票据和聊天记录，取消选中仍有用的截图。加入相簿不会创建独立备份。'],
      ['小批量确认', '查看数量和预计释放空间。检查 App 和系统的确认提示，不确定时取消操作。'],
    ],
    question: '不小心选中了需要的收据怎么办？',
    tip: '在确认前取消操作，重新检查选择。如果已删除，先去系统“照片”的“最近删除”里查找。',
  },
  'compare-similar-photos': {
    title: 'iPhone 连拍了很多张，怎样选出想保留的照片？',
    answer: '在 PhotoAgent 搜索重复照片，逐组对比。推荐保留的照片只是建议，最终由你选择。',
    steps: [
      ['从一组照片开始', '先查看重复项。姿势略有不同的照片也可以从一张照片出发查找相似项。'],
      ['放大比较细节', '检查眼睛、对焦和构图。表情不同或经过编辑的两个版本都可以留下。'],
      ['核对选择', '先确认要保留的照片，再选择其余项目。确认删除前检查数量，取消选中额外想留的照片。'],
    ],
    question: '查找相似图片会自动删除照片吗？',
    tip: '不会。查看结果后可以直接退出，保留整组照片。',
  },
  'private-photo-search': {
    title: '能不上传照片，在 iPhone 本机搜索相册吗？',
    answer: '可以。PhotoAgent 在设备上分析照片，不要求注册账号。直接在 App 里输入要找的内容即可。',
    steps: [
      ['选择授权范围', '可以先只授权少量图片。搜索只能覆盖允许访问的项目。'],
      ['用文字搜索', '输入“收据”并检查结果。截图文字识别在本机完成，无需将收据发到聊天工具里。'],
      ['检查模型和索引', '基础搜索可以直接使用。可选模型需要下载，完成索引后再尝试更详细的描述。'],
    ],
    question: '设备端分析是否意味着始终不需要网络？',
    tip: '仍有部分操作需要网络，例如从 iCloud 获取原片、下载模型。PhotoAgent 不会更改你的 iCloud 同步设置。',
  },
  'find-large-videos': {
    title: '怎么找出 iPhone 上占空间的大视频？',
    answer: '在 PhotoAgent 打开大视频清理，查看候选视频和选中项目的预计大小，再决定是否删除。',
    steps: [
      ['找出熟悉的片段', '从旧录屏、重复拍摄的片段和已导出的视频开始。'],
      ['播放检查', '查看开头和结尾。需要留存时，先确认独立备份可以完整播放。'],
      ['核对预计大小', '先选一两个视频，在确认页查看大小。使用 iCloud 照片时，删除可能同步到其他设备。'],
    ],
    question: '为什么实际释放的空间比预估小？',
    tip: '有些原片可能未完整保存在本机，删除的项目也可能还在“最近删除”。可以先检查 iPhone 储存空间。',
  },
  'siri-photo-shortcuts': {
    title: '如何用 Siri 和快捷指令在 iPhone 上搜索照片？',
    answer:
      '唤起 Siri，说“问问 PhotoAgent”，等 Siri 追问时再说“2016 年 3 月在东京拍的照片”。如果经常清理截图、重复照片或大视频，可以直接说下面的口令。每条指令都会打开 PhotoAgent 供你核对结果。',
    steps: [
      [
        '先在 PhotoAgent 里试搜',
        '授权访问想搜索的照片，等索引完成。若 Siri 听错了地名或日期，可以在“快捷指令”中打开“问问 PhotoAgent”，输入搜索条件。',
      ],
      [
        '“用 PhotoAgent 清理旧截图”',
        '“清理旧截图”会找出超过一年的截图。先检查日期，保留还要用的收据和票据，再选择想删除的截图。',
      ],
      [
        '“用 PhotoAgent 找重复照片”',
        '“查找重复照片”也可能找到相似照片。可以放大看看人物表情和对焦是否清晰，再决定保留哪张。',
      ],
      [
        '“用 PhotoAgent 找大视频”',
        '“查找大视频”可以帮你检查视频占用的空间。先播放确认内容，再决定是否删除。',
      ],
    ],
    question: 'Siri 能在锁屏时直接删掉照片吗？',
    tip: '这些快捷指令会打开 PhotoAgent，删除需要在 App 中确认。Siri 和 App 内的麦克风是不同的语音入口，能否唤起 Siri 取决于设备设置。',
  },
  'offline-photo-organizer': {
    title: '断网后还能用 PhotoAgent 搜索哪些照片？',
    answer: '可用已经存到 iPhone 本机且完成索引的照片做对照测试。云端原件、可选模型等资源可能需要联网获取。',
    steps: [
      ['先做对照', '选一张本地照片和一张截图，确认两张都已授权。输入“截图”，记下结果。'],
      [
        '断网后再试',
        '方便时断开无线和蜂窝网络，重复同一次文字搜索。打开缩略图，检查能否看到完整图片，然后恢复网络。',
      ],
      ['核对差异', '索引命中不代表原片已经下载。iCloud 原片、可选模型和首次使用的语音资源都可能需要联网。'],
    ],
    question: '查询地名会发送照片吗？',
    tip: 'PhotoAgent 不上传照片。查找街道或地标名时，Apple 地图可能收到大致位置，可在设置中关闭这项查询。',
  },
} satisfies Record<
  (typeof guides)[number]['slug'],
  {
    title: string;
    answer: string;
    steps: [string, string][];
    question: string;
    tip: string;
  }
>;

// Keep these dates tied to content changes, independent of the build clock.
export function guideDates(slug: string, lang: GuideLanguage) {
  if (slug === 'iphone-photo-organizer') return { published: '2026-12-26', modified: '2026-12-26' };
  if (slug === 'siri-photo-shortcuts') return { published: '2026-12-25', modified: '2027-01-01' };
  const added = lang === 'zh' || slug === 'offline-photo-organizer';
  return { published: added ? '2026-12-25' : '2026-12-24', modified: '2026-12-25' };
}
