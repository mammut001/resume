import type { FaqItem } from './questions';
import type { Locale } from './site';

/** Built only from the facts on the compare page: update both when prices or requirements are checked again. */
export const comparisonFaq: Record<Locale, { title: string; items: readonly FaqItem[] }> = {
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
  ja: {
    title: '写真整理アプリ選びでよくある質問',
    items: [
      { q: '週単位のサブスクリプションがない写真整理アプリはどれですか？', a: 'PhotoAgent と CleanMyPhone には週額プランの記載がありません。PhotoAgent Pro は年額か買い切り、CleanMyPhone は月額か年額です。Cleanup と Swipewipe には週額プランがあります。' },
      { q: 'サブスクリプションではなく買い切りで使えるのは？', a: 'PhotoAgent に買い切りがあり、Cleanup にも買い切りの選択肢があります。確認できた CleanMyPhone と Swipewipe のプランは、どちらもサブスクリプションです。' },
      { q: '重複した写真を消すのにアプリは必要ですか？', a: '完全に同じコピーなら必要ありません。Apple の「写真」で「コレクション」「ユーティリティ」「重複項目」の順に開くと、無料で結合できます。似た写真や古いスクリーンショットをまとめて整理するなら、アプリが便利です。' },
      { q: '古い iOS で使えるのはどれですか？', a: 'Cleanup は iOS 15、CleanMyPhone は iOS 17、Swipewipe は iOS 18 が必要です。PhotoAgent は iOS 26 または iPadOS 26 が必要なので、それより古いシステムでは使えません。' },
      { q: 'ひと言で写真を探してから削除できるのは？', a: 'PhotoAgent です。「1年以上前のスクリーンショット」と頼み、結果を確かめて、削除するものを確定します。1 枚ずつ見ていきたいなら、Swipewipe が向いています。' },
    ],
  },
  ko: {
    title: '사진 정리 앱을 고를 때 자주 묻는 질문',
    items: [
      { q: '주간 구독이 없는 iPhone 사진 정리 앱은 무엇인가요?', a: 'PhotoAgent와 CleanMyPhone에는 주간 플랜이 표시되어 있지 않습니다. PhotoAgent Pro는 연간 또는 한 번 구매, CleanMyPhone은 월간 또는 연간입니다. Cleanup과 Swipewipe에는 주간 플랜이 있습니다.' },
      { q: '구독 대신 한 번만 결제할 수 있는 앱은요?', a: 'PhotoAgent는 한 번 구매할 수 있고, Cleanup에는 평생 이용 옵션이 있습니다. 확인한 CleanMyPhone과 Swipewipe 플랜은 모두 구독입니다.' },
      { q: '중복 사진을 지우려면 앱이 필요한가요?', a: '완전히 같은 사본이라면 필요 없습니다. Apple 사진 앱의 ‘모음’, ‘기타’, ‘중복된 항목’에서 무료로 병합할 수 있습니다. 비슷한 사진이나 오래된 스크린샷을 한꺼번에 정리할 때는 앱이 편합니다.' },
      { q: '이전 버전 iOS에서는 무엇을 쓸 수 있나요?', a: 'Cleanup은 iOS 15, CleanMyPhone은 iOS 17, Swipewipe는 iOS 18이 필요합니다. PhotoAgent는 iOS 26 또는 iPadOS 26이 필요해서 이전 시스템에서는 쓸 수 없습니다.' },
      { q: '한 문장으로 사진을 찾은 다음 지울 수 있는 앱은요?', a: 'PhotoAgent입니다. “1년 넘은 스크린샷”이라고 요청하고, 결과를 확인한 뒤, 지울 것을 확정하세요. 한 장씩 넘겨 보는 쪽이 좋다면 Swipewipe가 맞습니다.' },
    ],
  },
  fr: {
    title: 'Questions pour choisir une app de tri de photos',
    items: [
      { q: 'Quelle app de tri de photos sur iPhone n’a pas d’abonnement à la semaine ?', a: 'PhotoAgent et CleanMyPhone n’affichent pas de formule à la semaine. PhotoAgent Pro se paie à l’année ou en un achat unique, CleanMyPhone au mois ou à l’année. Cleanup et Swipewipe ont des formules à la semaine.' },
      { q: 'Laquelle peut-on acheter une seule fois, sans abonnement ?', a: 'PhotoAgent propose un achat unique et Cleanup une option à vie. Les formules de CleanMyPhone et de Swipewipe que nous avons trouvées sont des abonnements.' },
      { q: 'Faut-il une app pour supprimer les doublons ?', a: 'Pas pour les copies exactes. Photos d’Apple les trouve et les fusionne gratuitement, dans Collections, Autres, Doublons. Une app aide pour les photos similaires, les vieilles captures et d’autres lots.' },
      { q: 'Laquelle fonctionne sur une ancienne version d’iOS ?', a: 'Cleanup demande iOS 15, CleanMyPhone iOS 17 et Swipewipe iOS 18. PhotoAgent demande iOS 26 ou iPadOS 26 : il ne convient pas aux systèmes plus anciens.' },
      { q: 'Laquelle trouve des photos à partir d’une phrase avant de les supprimer ?', a: 'PhotoAgent. Demandez « captures d’écran de plus d’un an », vérifiez les résultats et confirmez ce qu’il faut supprimer. Si vous préférez les parcourir une par une, Swipewipe est fait pour cela.' },
    ],
  },
};
