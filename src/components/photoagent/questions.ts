import { priceFor, type LocalPrice } from './prices';
import { APP_STORE_NAMES, APP_STORE_DEVELOPER, LOCALES, type Locale } from './site';

export type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

export const limitedAlbums = {
  en: {
    q: 'Can I create an Apple Photos album with access to selected photos only?',
    a: 'Yes. With limited access, PhotoAgent can create a new album in Apple Photos from the photos you select. It can update its own albums but may not see albums created in other apps.',
    link: { href: '/photoagent/support#limited-albums', label: 'How to save your results without creating a duplicate album' },
  },
  zh: {
    q: '只授权几张照片，能在苹果「照片」里新建相册吗？',
    a: '可以。只开放部分照片时，PhotoAgent 可以把你选中的照片存入系统「照片」的新相册，也可以更新自己创建的相册。其他应用创建的相册可能不会显示。',
    link: { href: '/photoagent/support#limited-albums-zh', label: '查看操作步骤，避免创建同名相册' },
  },
} satisfies Record<'en' | 'zh', FaqItem>;

/** US prices, written the way each language writes them. */
const prices = Object.fromEntries(LOCALES.map((lang) => [lang, priceFor(lang)])) as Record<Locale, LocalPrice>;

/** The home page questions. Prices are the US ones; keep the daily limit in step with dictionaries/*.ts. */
export const homeFaq: Record<Locale, { title: string; items: readonly FaqItem[] }> = {
  en: {
    title: 'Common questions',
    items: [
      { q: 'Is PhotoAgent free?', a: 'Yes, PhotoAgent is free to download, and searching, viewing and finding duplicates are free without a limit. Deleting, adding to albums, favoriting and hiding are free for 5 photos a day in total.' },
      { q: 'How much is PhotoAgent Pro?', a: `In the US, Pro is ${prices.en.yearly} a year with a 7-day free trial for new subscribers, or ${prices.en.lifetime} once. There is no weekly subscription. Prices differ by country.` },
      { q: 'Does PhotoAgent upload my photos?', a: 'No. PhotoAgent analyzes photos on your iPhone or iPad without an account. If iCloud Photos is on, Apple still syncs your library. To show street and landmark names, the location of a photo can be sent to Apple Maps. You can turn that off in Settings.' },
      { q: 'How is PhotoAgent different from Apple Photos?', a: 'PhotoAgent lets you describe a batch in one sentence, review it, then delete it or save it as an album. Apple Photos already searches and merges duplicates, so start there if that covers what you need.' },
      limitedAlbums.en,
      { q: 'Which devices does PhotoAgent work on?', a: 'PhotoAgent needs an iPhone with iOS 26 or an iPad with iPadOS 26, or later. There is no Android or Windows version.' },
      { q: 'Why are some photos missing from the results?', a: 'The first analysis is probably still running. It continues while the app is open, and in the background while the device charges. Also check which photos you allowed PhotoAgent to read.' },
      { q: 'Can PhotoAgent delete photos by itself?', a: 'No. You choose the photos, confirm in PhotoAgent, then confirm again in the iOS prompt. Deleted photos stay in Recently Deleted for 30 days.' },
      { q: 'What happens to Vault photos if I delete the app?', a: 'They are deleted with the app, because Vault photos are encrypted and kept only on that device. Only an encrypted device backup would still hold them, so move them back to Photos first.' },
      { q: 'What is PhotoAgent called on the App Store?', a: `Look for “${APP_STORE_NAMES.en}” by ${APP_STORE_DEVELOPER}.` },
    ],
  },
  zh: {
    title: '常见问题',
    items: [
      { q: 'PhotoAgent 免费吗？', a: '下载免费，搜索、查看和查找重复照片也免费，不限次数。删除、加入相册、收藏和隐藏每天合计免费 5 张。' },
      { q: 'PhotoAgent Pro 多少钱？', a: `美区价格是每年 ${prices.en.yearly}，新订阅可免费试用 7 天；也可以一次买断，${prices.en.lifetime}。没有周订阅，各地区价格不同。` },
      { q: 'PhotoAgent 会上传我的照片吗？', a: '不会。PhotoAgent 在 iPhone 或 iPad 上分析照片，无需注册。如果你开启了「iCloud 照片」，苹果仍会同步你的图库。为了显示街道和地标名称，照片的位置可能会发给 Apple 地图，可以在设置里关闭。' },
      { q: 'PhotoAgent 和苹果自带的“照片”有什么不同？', a: 'PhotoAgent 可以用一句话筛出一批照片，核对后再删除或存成相册。苹果“照片”本身就能搜索和合并重复项，如果够用，先用它就好。' },
      limitedAlbums.zh,
      { q: 'PhotoAgent 支持哪些设备？', a: '需要 iOS 26 或更高版本的 iPhone，或 iPadOS 26 或更高版本的 iPad。没有安卓版和 Windows 版。' },
      { q: '为什么有些照片搜不到？', a: '多半是首次分析还没做完。打开 App 时会继续分析，设备充电时也会在后台进行。另外请检查你允许 PhotoAgent 读取哪些照片。' },
      { q: 'PhotoAgent 会自己删照片吗？', a: '不会。照片由你来选，先在 PhotoAgent 里确认，再在 iOS 的提示里确认一次。删掉的照片会在“最近删除”里保留 30 天。' },
      { q: '删掉 App 后，保险箱里的照片还在吗？', a: '会随 App 一起删除，因为保险箱的照片加密后只存在这台设备上。除了加密的设备备份，别处没有副本，所以请先把它们移回“照片”。' },
      { q: '在 App Store 里叫什么名字？', a: `在中国大陆 App Store 搜索“${APP_STORE_NAMES.zh}”，认准开发者 ${APP_STORE_DEVELOPER}。` },
    ],
  },
  ja: {
    title: 'よくある質問',
    items: [
      { q: 'PhotoAgent は無料ですか？', a: 'ダウンロードは無料です。検索、表示、重複した写真を探すことも、回数の制限なく無料で使えます。削除、アルバムへの追加、お気に入り、非表示は、合わせて 1 日 5 枚まで無料です。' },
      { q: 'PhotoAgent Pro はいくらですか？', a: `米国の価格は年額 ${prices.ja.yearly} で、新しく登録する人は 7 日間無料で試せます。買い切りは ${prices.ja.lifetime} です。週単位のサブスクリプションはありません。価格は国によって異なります。` },
      { q: '写真はアップロードされますか？', a: 'いいえ。PhotoAgent は iPhone や iPad 上で写真を分析し、アカウントは不要です。iCloud 写真がオンの場合、写真ライブラリの同期は続きます。通りやランドマークの名前を表示するために、写真の位置が Apple マップに送られることがあります。これは設定でオフにできます。' },
      { q: 'Apple の「写真」と何が違いますか？', a: 'PhotoAgent では、ひと言で写真をまとめて集め、確認してから削除したり、アルバムに保存したりできます。Apple の「写真」にも検索と重複項目の結合があるので、それで足りるなら、まずはそちらを使ってください。' },
      { q: 'どのデバイスで使えますか？', a: 'iOS 26 以降の iPhone、または iPadOS 26 以降の iPad で使えます。Android 版と Windows 版はありません。' },
      { q: '見つからない写真があるのはなぜですか？', a: '最初の分析がまだ終わっていない可能性があります。分析は、アプリを開いている間と、充電中にバックグラウンドで進みます。PhotoAgent に許可した写真の範囲も確認してください。' },
      { q: '写真が勝手に削除されることはありますか？', a: 'ありません。写真を選ぶのはご自分で、PhotoAgent で確認したあと、iOS の画面でもう一度確認します。削除した写真は「最近削除した項目」に 30 日間残ります。' },
      { q: 'アプリを削除すると、保管庫の写真はどうなりますか？', a: 'アプリと一緒に削除されます。保管庫の写真は暗号化され、そのデバイスの中にしかないためです。暗号化されたデバイスのバックアップ以外にコピーはないので、先に「写真」へ戻してください。' },
      { q: 'App Store での名前は何ですか？', a: `日本の App Store では「${APP_STORE_NAMES.ja}」です。デベロッパは ${APP_STORE_DEVELOPER} です。` },
    ],
  },
  ko: {
    title: '자주 묻는 질문',
    items: [
      { q: 'PhotoAgent는 무료인가요?', a: '네, 다운로드는 무료이고 검색, 보기, 중복 사진 찾기도 횟수 제한 없이 무료입니다. 삭제, 앨범에 추가, 즐겨찾기, 가리기는 모두 합쳐 하루 5장까지 무료입니다.' },
      { q: 'PhotoAgent Pro는 얼마인가요?', a: `미국 가격은 연간 ${prices.ko.yearly}이며 신규 구독자는 7일 동안 무료로 써 볼 수 있습니다. 한 번 구매하면 ${prices.ko.lifetime}입니다. 주간 구독은 없고, 가격은 국가마다 다릅니다.` },
      { q: 'PhotoAgent가 사진을 업로드하나요?', a: '아니요. PhotoAgent는 계정 없이 iPhone이나 iPad에서 사진을 분석합니다. iCloud 사진이 켜져 있으면 사진 보관함은 계속 동기화됩니다. 거리와 랜드마크 이름을 보여 주기 위해 사진의 위치가 Apple 지도로 전송될 수 있는데, 설정에서 끌 수 있습니다.' },
      { q: 'Apple 사진 앱과 무엇이 다른가요?', a: 'PhotoAgent에서는 한 문장으로 사진을 모으고, 확인한 뒤 삭제하거나 앨범으로 저장할 수 있습니다. Apple 사진 앱에도 검색과 중복 항목 병합이 있으니, 그것으로 충분하면 먼저 써 보세요.' },
      { q: '어떤 기기에서 쓸 수 있나요?', a: 'iOS 26 이상의 iPhone 또는 iPadOS 26 이상의 iPad가 필요합니다. Android나 Windows 버전은 없습니다.' },
      { q: '왜 어떤 사진은 결과에 나오지 않나요?', a: '첫 분석이 아직 끝나지 않았을 가능성이 큽니다. 분석은 앱이 열려 있는 동안, 그리고 충전 중에는 백그라운드에서 이어집니다. PhotoAgent가 읽을 수 있게 허용한 사진도 확인해 보세요.' },
      { q: 'PhotoAgent가 사진을 알아서 삭제하나요?', a: '아니요. 사진은 직접 고르고, PhotoAgent에서 확인한 다음 iOS 창에서 한 번 더 확인합니다. 삭제한 사진은 ‘최근 삭제된 항목’에 30일 동안 남습니다.' },
      { q: '앱을 삭제하면 금고 사진은 어떻게 되나요?', a: '앱과 함께 삭제됩니다. 금고 사진은 암호화되어 그 기기에만 있기 때문입니다. 암호화된 기기 백업 말고는 사본이 없으니 먼저 사진 앱으로 되돌리세요.' },
      { q: 'App Store에서는 이름이 무엇인가요?', a: `한국 App Store에서 ‘${APP_STORE_NAMES.ko}’을 검색하세요. 개발자는 ${APP_STORE_DEVELOPER}입니다.` },
    ],
  },
  es: {
    title: 'Preguntas frecuentes',
    items: [
      { q: '¿PhotoAgent es gratis?', a: 'Sí, la descarga es gratis, y también buscar, ver y encontrar duplicados, sin límite. Borrar, añadir a álbumes, marcar como favoritas y ocultar es gratis para 5 fotos al día en total.' },
      { q: '¿Cuánto cuesta PhotoAgent Pro?', a: `En Estados Unidos, Pro cuesta ${prices.es.yearly} al año, con 7 días de prueba gratis para suscriptores nuevos, o ${prices.es.lifetime} en un solo pago. No hay suscripción semanal. El precio varía según el país.` },
      { q: '¿PhotoAgent sube mis fotos?', a: 'No. PhotoAgent analiza las fotos en tu iPhone o iPad sin necesidad de una cuenta. Si tienes activado Fotos en iCloud, Apple sigue sincronizando tu fototeca. Para mostrar nombres de calles y lugares conocidos, la ubicación de una foto puede enviarse a Mapas de Apple. Puedes desactivarlo en Ajustes.' },
      { q: '¿En qué se diferencia de Fotos de Apple?', a: 'Con PhotoAgent describes un grupo de fotos en una frase, lo revisas y luego lo borras o lo guardas como álbum. Fotos de Apple ya busca y fusiona duplicados, así que empieza por ahí si te basta.' },
      { q: '¿En qué dispositivos funciona?', a: 'Necesita un iPhone con iOS 26 o un iPad con iPadOS 26, o posterior. No hay versión para Android ni Windows.' },
      { q: '¿Por qué faltan algunas fotos en los resultados?', a: 'Lo más probable es que el primer análisis no haya terminado. Continúa mientras la app está abierta y, en segundo plano, mientras el dispositivo se carga. Comprueba también a qué fotos diste acceso.' },
      { q: '¿PhotoAgent puede borrar fotos por su cuenta?', a: 'No. Tú eliges las fotos, confirmas en PhotoAgent y vuelves a confirmar en el aviso de iOS. Las fotos borradas quedan 30 días en Eliminado recientemente.' },
      { q: '¿Qué pasa con las fotos de la Caja fuerte si borro la app?', a: 'Se borran con la app, porque están cifradas y solo se guardan en ese dispositivo. Solo quedarían en una copia de seguridad cifrada del dispositivo, así que antes devuélvelas a Fotos.' },
      { q: '¿Cómo se llama en el App Store?', a: `Busca “${APP_STORE_NAMES.es}” de ${APP_STORE_DEVELOPER}.` },
    ],
  },
  pt: {
    title: 'Perguntas frequentes',
    items: [
      { q: 'O PhotoAgent é grátis?', a: 'Sim, baixar é grátis, e buscar, ver e encontrar duplicatas também, sem limite. Apagar, adicionar a álbuns, favoritar e ocultar é grátis para 5 fotos por dia no total.' },
      { q: 'Quanto custa o PhotoAgent Pro?', a: `Nos Estados Unidos, o Pro custa ${prices.pt.yearly} por ano, com 7 dias de teste grátis para novos assinantes, ou ${prices.pt.lifetime} em uma única compra. Não há assinatura semanal. O preço varia por país.` },
      { q: 'O PhotoAgent envia minhas fotos?', a: 'Não. O PhotoAgent analisa as fotos no iPhone ou iPad sem exigir uma conta. Se o Fotos do iCloud estiver ativado, a Apple continuará sincronizando sua fototeca. Para mostrar nomes de ruas e pontos conhecidos, a localização de uma foto pode ser enviada ao Mapas da Apple. Você pode desativar isso nos Ajustes.' },
      { q: 'Qual é a diferença para o Fotos da Apple?', a: 'No PhotoAgent você descreve um grupo de fotos em uma frase, confere e depois apaga ou salva como álbum. O Fotos da Apple já busca e combina duplicatas, então comece por ele se for o bastante.' },
      { q: 'Em quais aparelhos funciona?', a: 'É preciso um iPhone com iOS 26 ou um iPad com iPadOS 26, ou posterior. Não há versão para Android nem Windows.' },
      { q: 'Por que algumas fotos não aparecem nos resultados?', a: 'Provavelmente a primeira análise ainda não terminou. Ela continua enquanto o app está aberto e, em segundo plano, enquanto o aparelho carrega. Confira também a quais fotos você deu acesso.' },
      { q: 'O PhotoAgent apaga fotos sozinho?', a: 'Não. Você escolhe as fotos, confirma no PhotoAgent e confirma de novo no aviso do iOS. As fotos apagadas ficam 30 dias em Apagados.' },
      { q: 'O que acontece com as fotos do Cofre se eu apagar o app?', a: 'Elas são apagadas junto, porque ficam criptografadas e só nesse aparelho. Só restariam em um backup criptografado do aparelho, então devolva as fotos ao Fotos antes.' },
      { q: 'Qual é o nome na App Store?', a: `Na App Store do Brasil, procure “${APP_STORE_NAMES.pt}”, de ${APP_STORE_DEVELOPER}.` },
    ],
  },
  fr: {
    title: 'Questions fréquentes',
    items: [
      { q: 'PhotoAgent est-il gratuit ?', a: 'Oui, le téléchargement est gratuit, tout comme chercher, voir et trouver les doublons, sans limite. Supprimer, ajouter à un album, mettre en favori et masquer est gratuit pour 5 photos par jour au total.' },
      { q: 'Combien coûte PhotoAgent Pro ?', a: `Aux États-Unis, Pro coûte ${prices.fr.yearly} par an, avec 7 jours d’essai gratuit pour les nouveaux abonnés, ou ${prices.fr.lifetime} en un achat unique. Il n’y a pas d’abonnement à la semaine. Le prix varie selon le pays.` },
      { q: 'PhotoAgent envoie-t-il mes photos ?', a: 'Non. PhotoAgent analyse les photos sur votre iPhone ou iPad, sans compte. Si Photos iCloud est activé, Apple continue de synchroniser votre photothèque. Pour afficher les noms de rues et de lieux connus, la localisation d’une photo peut être envoyée à Plans d’Apple. Vous pouvez le désactiver dans les réglages.' },
      { q: 'Quelle différence avec Photos d’Apple ?', a: 'Avec PhotoAgent, vous décrivez un lot de photos en une phrase, vous le vérifiez, puis vous le supprimez ou l’enregistrez comme album. Photos d’Apple sait déjà chercher et fusionner les doublons : commencez par là si cela vous suffit.' },
      { q: 'Sur quels appareils fonctionne-t-il ?', a: 'Il faut un iPhone sous iOS 26 ou un iPad sous iPadOS 26, ou une version plus récente. Il n’existe pas de version Android ni Windows.' },
      { q: 'Pourquoi certaines photos manquent-elles dans les résultats ?', a: 'La première analyse n’est sans doute pas terminée. Elle continue tant que l’app est ouverte et, en arrière-plan, pendant la recharge. Vérifiez aussi les photos auxquelles vous avez donné accès.' },
      { q: 'PhotoAgent peut-il supprimer des photos tout seul ?', a: 'Non. Vous choisissez les photos, confirmez dans PhotoAgent, puis confirmez encore dans le message d’iOS. Les photos supprimées restent 30 jours dans Suppressions récentes.' },
      { q: 'Que deviennent les photos du Coffre si je supprime l’app ?', a: 'Elles sont supprimées avec l’app, car elles sont chiffrées et conservées uniquement sur cet appareil. Seule une sauvegarde chiffrée de l’appareil les contiendrait encore : remettez-les d’abord dans Photos.' },
      { q: 'Comment s’appelle-t-il sur l’App Store ?', a: `Recherchez « ${APP_STORE_NAMES.fr} » de ${APP_STORE_DEVELOPER} sur l’App Store.` },
    ],
  },
};

export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
