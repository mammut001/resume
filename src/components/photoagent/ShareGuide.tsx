'use client';

import { useState } from 'react';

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
