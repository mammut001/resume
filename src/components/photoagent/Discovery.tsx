import { RESUME_DATA } from '@/data/resume-data';

const choices = [
  ['recommendation', 'ChatGPT suggested PhotoAgent when I asked for an app', '我问有什么好用的软件，ChatGPT 推荐了 PhotoAgent'],
  ['feature', 'I searched for a specific photo task in ChatGPT', '我在 ChatGPT 里问怎么处理照片时发现了它'],
  ['shared', 'Someone shared a PhotoAgent link with me in ChatGPT', '有人在 ChatGPT 里分享了 PhotoAgent 链接'],
  ['other', 'Another way or unsure', '其他方式或不确定'],
] as const;

export default function Discovery({ zh }: { zh: boolean }) {
  const email = RESUME_DATA.contact.email;
  const subject = zh ? '我是怎么发现 PhotoAgent 的' : 'How I found PhotoAgent';
  return (
    <details className="pa-clay mx-auto max-w-2xl p-5">
      <summary className="cursor-pointer font-semibold">
        {zh ? '你是怎么发现 PhotoAgent 的？（选填）' : 'How did you find PhotoAgent? (optional)'}
      </summary>
      <p className="my-3 text-sm">
        {zh
          ? '选择一项，在邮件应用中打开草稿。只有你点发送后，开发者才会收到答案，并看到你的发件地址。请勿附上照片或聊天记录。'
          : 'Choose an answer to open an email draft. If you send it, the developer will see your answer and email address. Please leave out photos and chat history.'}
      </p>
      {choices.map(([id, en, cn]) => {
        const answer = zh ? cn : en;
        return (
          <a
            key={id}
            href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(answer)}`}
            className="block border-t border-(--pa-card-border) py-3 text-left underline"
          >
            {answer}
          </a>
        );
      })}
      <p className="mt-2 break-words text-sm">{zh ? '收件人' : 'To'} · {email}</p>
    </details>
  );
}
