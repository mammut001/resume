import type { ComparisonLocale } from './comparison';
import type { FaqItem } from './questions';

/** Built only from the facts on the compare page: update both when prices or requirements are checked again. */
export const comparisonFaq: Record<ComparisonLocale, { title: string; items: readonly FaqItem[] }> = {
  en: {
    title: 'Questions about choosing a photo cleaner',
    items: [
      { q: 'Which iPhone photo cleaner has no weekly subscription?', a: 'PhotoAgent and CleanMyPhone list no weekly plan. PhotoAgent Pro is yearly or a one-time purchase, and CleanMyPhone is monthly or yearly. Cleanup and Swipewipe both sell weekly plans.' },
      { q: 'Which one can I buy once instead of subscribing?', a: 'PhotoAgent has a one-time purchase and Cleanup has a lifetime option. The CleanMyPhone and Swipewipe plans we found are subscriptions.' },
      { q: 'Do I need an app to remove duplicate photos?', a: 'Not for exact copies. Apple Photos finds and merges duplicates for free, under Collections, Utilities, Duplicates. An app helps with similar shots, old screenshots and other batches.' },
      { q: 'Which one works on an older version of iOS?', a: 'Cleanup needs iOS 15, CleanMyPhone iOS 17 and Swipewipe iOS 18. PhotoAgent needs iOS 26 or iPadOS 26, so it is not an option on an older system.' },
      { q: 'Which one finds photos from a sentence before I delete them?', a: 'PhotoAgent does. Ask for “screenshots older than a year”, check the matches, and confirm what to delete. If you prefer to go through photos one by one, Swipewipe is made for that.' },
    ],
  },
  zh: {
    title: '挑选照片清理 App 的常见问题',
    items: [
      { q: '哪款 iPhone 照片清理 App 没有周订阅？', a: 'PhotoAgent 和 CleanMyPhone 没有列出周订阅。PhotoAgent Pro 可以按年付或一次买断，CleanMyPhone 按月或按年付。Cleanup 和 Swipewipe 都有周订阅。' },
      { q: '哪款可以一次买断，不用订阅？', a: 'PhotoAgent 可以一次买断，Cleanup 有终身选项。我们查到的 CleanMyPhone 和 Swipewipe 方案都是订阅。' },
      { q: '删除重复照片一定要装 App 吗？', a: '完全相同的副本不用。苹果“照片”可以免费查找并合并，入口在“精选集”的“更多项目”里的“重复项目”。相似照片、旧截图这类成批的整理，用 App 会更方便。' },
      { q: '系统版本比较旧，可以用哪款？', a: 'Cleanup 需要 iOS 15，CleanMyPhone 需要 iOS 17，Swipewipe 需要 iOS 18。PhotoAgent 需要 iOS 26 或 iPadOS 26，旧系统用不了。' },
      { q: '哪款可以先用一句话找出照片，再决定删不删？', a: 'PhotoAgent 可以。说“一年前的截图”，核对找到的照片，再确认要删除哪些。如果更喜欢一张张滑着看，Swipewipe 就是这样用的。' },
    ],
  },
  pt: {
    title: 'Dúvidas ao escolher um app para limpar fotos',
    items: [
      { q: 'Qual app de limpeza de fotos para iPhone não tem assinatura semanal?', a: 'O PhotoAgent e o CleanMyPhone não listam plano semanal. O PhotoAgent Pro é anual ou uma compra única, e o CleanMyPhone é mensal ou anual. O Cleanup e o Swipewipe vendem planos semanais.' },
      { q: 'Qual posso comprar uma única vez, sem assinatura?', a: 'O PhotoAgent tem compra única, e o Cleanup tem uma opção vitalícia. Os planos do CleanMyPhone e do Swipewipe que encontramos são assinaturas.' },
      { q: 'Preciso de um app para remover fotos duplicadas?', a: 'Para cópias exatas, não. O Fotos da Apple encontra e combina duplicatas de graça, em Coleções, Mais Itens, Duplicatas. Um app ajuda com fotos parecidas, capturas antigas e outros lotes.' },
      { q: 'Qual funciona em uma versão mais antiga do iOS?', a: 'O Cleanup requer iOS 15, o CleanMyPhone iOS 17 e o Swipewipe iOS 18. O PhotoAgent requer iOS 26 ou iPadOS 26, então não serve para sistemas mais antigos.' },
      { q: 'Qual encontra fotos a partir de uma frase antes de apagar?', a: 'O PhotoAgent. Peça “capturas de tela de mais de um ano”, confira os resultados e confirme o que apagar. Se você prefere ver foto por foto, o Swipewipe foi feito para isso.' },
    ],
  },
  es: {
    title: 'Dudas al elegir una app para limpiar fotos',
    items: [
      { q: '¿Qué app para limpiar fotos en el iPhone no tiene suscripción semanal?', a: 'PhotoAgent y CleanMyPhone no muestran ningún plan semanal. PhotoAgent Pro es anual o de compra única, y CleanMyPhone es mensual o anual. Cleanup y Swipewipe venden planes semanales.' },
      { q: '¿Cuál puedo comprar una sola vez, sin suscripción?', a: 'PhotoAgent tiene compra única y Cleanup ofrece una opción de por vida. Los planes de CleanMyPhone y Swipewipe que encontramos son suscripciones.' },
      { q: '¿Necesito una app para quitar fotos duplicadas?', a: 'Para copias exactas, no. Fotos de Apple encuentra y fusiona duplicados gratis, en Colecciones, Otros elementos, Duplicados. Una app ayuda con fotos parecidas, capturas antiguas y otros grupos.' },
      { q: '¿Cuál funciona en una versión anterior de iOS?', a: 'Cleanup requiere iOS 15, CleanMyPhone iOS 17 y Swipewipe iOS 18. PhotoAgent requiere iOS 26 o iPadOS 26, así que no sirve en sistemas anteriores.' },
      { q: '¿Cuál encuentra fotos con una frase antes de borrarlas?', a: 'PhotoAgent. Pide “capturas de pantalla de hace más de un año”, revisa los resultados y confirma qué borrar. Si prefieres repasarlas una a una, Swipewipe está pensada para eso.' },
    ],
  },
};
