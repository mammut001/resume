import Image from 'next/image';
import { comparison, type ComparisonLocale } from './comparison';
import { examples } from './examples';

const notes = {
  en: 'Save the eight sample photos adapted from Wikimedia Commons (CC0). Give PhotoAgent access to just those photos and wait for indexing to finish.',
  zh: '保存取自维基共享资源的 8 张测试照片（CC0）。只让 PhotoAgent 访问这 8 张照片，等索引完成后再搜索。',
  pt: 'As fotos são do Wikimedia Commons (CC0). As telas mostram buscas em inglês. Toque para ampliar.',
  es: 'Las fotos provienen de Wikimedia Commons (CC0). Las capturas muestran búsquedas en inglés. Toca para ampliar.',
};

export default function TravelProof({ lang }: { lang: ComparisonLocale }) {
  const copy = comparison[lang];
  const recorded = lang === 'zh' ? 'zh' : 'en';
  const photos = examples.filter((item) => item.lang === recorded && item.group === 'travel').slice(0, 2);
  const unit = { en: ' photos', zh: ' 张', pt: ' fotos', es: ' fotos' }[lang];
  return (
    <section
      id="search"
      className="scroll-mt-16 pa-section mx-auto grid max-w-5xl items-center gap-8 px-5 md:grid-cols-2"
    >
      <div className="space-y-5">
        <h2 className="pa-h2">{copy.proof}</h2>
        <p className="pa-lead">{copy.result}</p>
        <p>{notes[lang]}</p>
        <a className="block font-semibold underline" href={`/photoagent/${lang}/demo`}>
          {
            {
              zh: '对照中英文搜索结果',
              en: 'Compare the English and Chinese searches',
              pt: 'Como buscar fotos por data e local no iPhone',
              es: 'Cómo buscar fotos por fecha y lugar en el iPhone',
            }[lang]
          }{' '}
          →
        </a>
        <a className="inline-block font-semibold underline" href="/photoagent/demo/japan.zip" download>
          {copy.sample}
        </a>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {photos.map((item) => (
          <a key={item.image} href={item.image} className="text-center">
            <Image
              src={item.image}
              alt={item.text}
              sizes="(max-width: 767px) 45vw, 260px"
              width={1206}
              height={2622}
              className="mb-3 rounded-2xl shadow-lg"
            />
            <strong>{item.count + unit}</strong>
            <span lang={item.lang} className="block text-sm">
              {item.text}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
