import Image from 'next/image';
import { comparison } from './comparison';
import { examples } from './examples';

export default function TravelProof({ lang }: { lang: 'pt' | 'es' }) {
  const copy = comparison[lang];
  const photos = examples.filter((item) => item.lang === 'en' && item.group === 'travel').slice(0, 2);
  return (
    <section
      id="search"
      className="scroll-mt-16 pa-section mx-auto grid max-w-5xl items-center gap-8 px-5 md:grid-cols-2"
    >
      <div className="space-y-5">
        <h2 className="pa-h2">{copy.proof}</h2>
        <p className="pa-lead">{copy.result}</p>
        <p>
          {lang === 'pt'
            ? 'As fotos são do Wikimedia Commons (CC0). As telas mostram buscas em inglês. Toque para ampliar.'
            : 'Las fotos provienen de Wikimedia Commons (CC0). Las capturas muestran búsquedas en inglés. Toca para ampliar.'}
        </p>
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
              unoptimized
              width={1206}
              height={2622}
              className="mb-3 rounded-2xl shadow-lg"
            />
            <strong>{item.count} fotos</strong>
            <span lang="en" className="block text-sm">
              {item.text}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
