const results = [
  ['screenshots', 7],
  ['screenshots older than a year', 6],
  ['一年前的截图', 6],
  ['old screenshots', 6],
] as const;

export default function ScreenshotExperiment({ zh }: { zh: boolean }) {
  return (
    <section id="sample" className="my-8 border-y border-(--pa-card-border) py-6">
      <p className="pa-kicker">{zh ? '样本测试 · 2026 年 12 月 25 日' : 'Sample test · December 25, 2026'}</p>
      <h2 className="my-3 text-2xl font-bold text-(--pa-title)">
        {zh ? '7 张截图里，哪些会被选出来？' : 'Which of seven screenshots match?'}
      </h2>
      <p>
        {zh
          ? '我们在 iPhone 17 Pro 模拟器（iOS 26.5）中运行 PhotoAgent 1.1.1 开发版。导入 7 张带截图标记的合成 PNG 和 3 张普通 JPEG，对每条请求分别搜索，没有删除任何照片。'
          : 'We ran a development build of PhotoAgent 1.1.1 on an iPhone 17 Pro simulator with iOS 26.5. We imported seven synthetic PNGs marked as screenshots and three JPEGs, ran each search separately and deleted nothing.'}
      </p>
      <table className="my-5 w-full text-left">
        <thead>
          <tr>
            <th scope="col">{zh ? '输入的原文' : 'Typed request'}</th>
            <th scope="col" className="text-right">
              {zh ? '找到的张数' : 'Matches'}
            </th>
          </tr>
        </thead>
        <tbody>
          {results.map(([q, n]) => (
            <tr key={q} className="border-t border-(--pa-card-border)">
              <td className="py-2" lang={q.startsWith('一') ? 'zh-CN' : 'en'}>
                {q}
              </td>
              <td className="text-right font-bold tabular-nums">{n}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        {zh
          ? '带时间条件的搜索保留了 2024 年的 6 张截图，排除了 2026 年 9 月 14 日的行程截图。日期会随搜索时间滚动，导入方式也可能改变日期或截图标记。这组样本只验证了这些查询。'
          : 'The age filter kept six screenshots from 2024 and excluded the itinerary dated September 14, 2026. The cutoff moves with the search date. Imports may change dates or screenshot flags. These counts apply only to this test.'}
      </p>
      <a
        className="mt-5 inline-block font-semibold text-(--pa-accent-text) underline"
        href="/photoagent/screenshot-samples.zip"
        download
      >
        {zh ? '下载 10 张合成测试图片（ZIP，约 930 KB）' : 'Download 10 synthetic images (ZIP, about 930 KB)'}
      </a>
      <details className="mt-3">
        <summary className="cursor-pointer font-semibold">
          {zh ? '如何复现？' : 'How to repeat the test'}
        </summary>
        <p className="mt-2">
          {zh
            ? '在 Mac 上解压并进入图片目录。只启动一台测试模拟器，运行下方命令。授权 PhotoAgent 访问样本并等待索引完成，逐条输入表格中的请求。相册里的其他截图也会计入结果。'
            : 'On a Mac, unzip and open the folder containing the images in Terminal. With just one test simulator booted, run the command below. Allow PhotoAgent to read the samples, wait for indexing and type each request. Other screenshots in your library can increase the counts.'}
        </p>
        <code className="mt-3 block break-words text-sm">xcrun simctl addmedia booted *.png *.jpg</code>
      </details>
    </section>
  );
}
