'use client';

import { track } from '@vercel/analytics';
import { useEffect, useState } from 'react';

const choices = [
  ['recommendation', 'ChatGPT suggested PhotoAgent when I asked for an app', '我问有什么好用的软件，ChatGPT 推荐了 PhotoAgent'],
  ['feature', 'I searched for a specific photo task in ChatGPT', '我在 ChatGPT 里问怎么处理照片时发现了它'],
  ['shared', 'Someone shared a PhotoAgent link with me in ChatGPT', '有人在 ChatGPT 里分享了 PhotoAgent 链接'],
  ['other', 'Another way or unsure', '其他方式或不确定'],
] as const;

// Keep preview runs and explicitly marked production QA out of these two events.
function entrySource() {
  if (location.hostname !== 'cv.paytonpei.top') return;
  const params = new URLSearchParams(location.search);
  try {
    if (params.get('pa_test') === '1') sessionStorage.setItem('pa_test', '1');
    if (sessionStorage.getItem('pa_test') === '1') return;
    const key = 'pa_entry';
    const source = params.get('utm_source');
    if (source === 'pa_share') sessionStorage.setItem(key, 'shared_link');
    else if (source === 'chatgpt.com' || document.referrer.startsWith('https://chatgpt.com/'))
      sessionStorage.setItem(key, 'chatgpt');
    else if (!document.referrer.startsWith(location.origin + '/')) sessionStorage.removeItem(key);
    const entry = sessionStorage.getItem(key);
    return entry === 'chatgpt' || entry === 'shared_link' ? entry : 'unknown';
  } catch {
    return;
  }
}

export function recordDiscovery(event: 'pa_discovery' | 'pa_store_click', page: string, choice?: string) {
  const lang = document.documentElement.lang;
  if (!['en', 'zh-CN', 'es', 'pt-BR'].includes(lang)) return;
  const entry = entrySource();
  if (entry) track(event, { page, lang, entry, ...(choice && { choice }) });
}

export function ShareGuide({ zh }: { zh: boolean }) {
  const [message, setMessage] = useState('');
  async function copy() {
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set('utm_source', 'pa_share');
    try {
      await navigator.clipboard.writeText(url.href);
      setMessage(zh ? '链接已复制' : 'Link copied');
    } catch {
      setMessage(url.href);
    }
  }
  return (
    <div className="min-w-0">
      <button type="button" className="py-3 font-semibold underline" onClick={copy}>
        {zh ? '复制指南链接' : 'Copy guide link'}
      </button>
      <p className="break-all text-sm" role="status">
        {message}
      </p>
    </div>
  );
}

export default function Discovery({ page, zh }: { page: string; zh: boolean }) {
  useEffect(() => {
    entrySource();
  }, []);
  const [answered, setAnswered] = useState(false);
  return (
    <details className="pa-clay mx-auto max-w-2xl p-5">
      <summary className="cursor-pointer font-semibold">
        {zh ? '你是怎么发现 PhotoAgent 的？（选填）' : 'How did you find PhotoAgent? (optional)'}
      </summary>
      <div aria-live="polite">
        {answered ? (
          <p className="mt-3">{zh ? '谢谢你的反馈。' : 'Thanks for your feedback.'}</p>
        ) : (
          <>
            <p className="my-3 text-sm">
              {zh
                ? '点击选项就会将答案发送到网站统计服务。无需提供聊天记录或照片。'
                : 'Choose the closest answer to share it with our website analytics. We don’t ask for your chat or photos.'}
            </p>
            {choices.map(([id, label, chineseLabel]) => (
              <button
                key={id}
                type="button"
                className="block w-full border-t border-(--pa-card-border) py-3 text-left hover:underline"
                onClick={() => {
                  setAnswered(true);
                  recordDiscovery('pa_discovery', page, id);
                }}
              >
                {zh ? chineseLabel : label}
              </button>
            ))}
          </>
        )}
      </div>
    </details>
  );
}
