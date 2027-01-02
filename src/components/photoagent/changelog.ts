import type { Locale } from './site';

type Changelog = {
  title: string;
  back: string;
  description: string;
  /** Shown instead of a date for a version that is not on the App Store yet. */
  upcoming: string;
  initial: string;
};

/** One App Store version, newest first. `date` is null until the version is on the App Store. */
type Release = {
  version: string;
  date: string | null;
  notes: Record<Locale, readonly string[]>;
};

export const initialReleaseDate = '2026-11-28';

export const releases: readonly Release[] = [
  {
    version: '1.3.0',
    date: null,
    notes: {
      en: [
        'Name a person in Find by Face, and PhotoAgent suggests more photos of them. It all happens on your device.',
        'Search a person and a scene together, such as “Emma at the beach”. Name yourself “me”, and “me at the beach” works too.',
        'Find photos by month, day or weekday, such as “June”, “August 15” or “last Tuesday”.',
        'Touch and hold a photo in Library, then “Make Event Album”, to save the photos taken around the same time and place.',
        'After a search, tap Review to swipe through the photos one at a time. A swipe left marks a photo for deletion. Swipe right to keep it. You can undo either swipe. Nothing is deleted until you confirm, and the grid is one tap away.',
        'Photos you swipe right to keep no longer come up in later cleanups. Settings can bring them back.',
        'Suggestions for the things you name start after 3 photos and remember what you leave out.',
        'Everyone gets a one-time allowance of 100 photos for deleting, saving to albums, favoriting or hiding. After that, you can change 10 photos a day for free. The allowances do not stack.',
      ],
      zh: [
        '给一个人起名后，PhotoAgent 会按人脸推荐可能拍到这个人的其他照片，全程在你的设备上完成。',
        '人和场景可以一起搜，比如“小雨在海边”。给自己起名叫“我”，就能搜“我在海边”。',
        '支持按月份、日期和星期查找，比如“六月”“8月15日”“上周三”。',
        '在图库中长按一张照片，选“整理成活动相册”，把同一时间、地点附近拍的照片存成相册。',
        '搜到照片后点“查看”，一张张滑动整理。左滑标记删除，右滑保留，每一步都能撤销。你确认之前不会删除任何照片，也可以随时切换到网格。',
        '右滑保留过的照片，以后清理时不再出现。想重新看到，可以在设置里恢复。',
        '你命名过的事物，满 3 张照片后开始推荐，并记住你没选的照片。',
        '删除、存入相册、收藏和隐藏共用一次性 100 张免费额度。用完后每天可免费处理 10 张。两项额度不叠加。',
      ],
      ja: [
        '「顔で探す」：人に名前を付けると、その人の写真をさらに提案します。すべてデバイス上で行われます。',
        '「海辺のゆい」のように、人と場面を組み合わせて検索できます。',
        '「6月」「8月15日」「先週の水曜日」のように、月・日付・曜日で写真を探せます。',
        'ライブラリで写真を長押しして「イベントのアルバムを作成」を選ぶと、同じ頃に近くで撮った写真をアルバムにできます。',
        '検索後に「レビュー」をタップすると、写真を1枚ずつスワイプして整理できます。左で削除対象に、右で残し、どのスワイプも取り消せます。確認するまで何も削除されず、いつでもグリッドに切り替えられます。',
        '右にスワイプして残した写真は、次回以降の整理に出てきません。設定から元に戻せます。',
        '名前を付けたものの候補は3枚登録すると表示され、選ばなかった写真は記憶されます。',
        'どなたでも1回限り100枚まで、削除・アルバムへの保存・お気に入り・非表示が無料に。その後は1日10枚まで無料です（これまでは5枚）。',
      ],
      ko: [
        '얼굴로 찾기: 사람에게 이름을 붙이면 그 사람의 사진을 더 추천해 줘요. 모든 과정은 기기에서만 이루어져요.',
        '“바닷가에 있는 지민”처럼 사람과 장면을 함께 검색할 수 있어요.',
        '“6월”, “8월 15일”, “지난주 수요일”처럼 월, 날짜, 요일로 사진을 찾을 수 있어요.',
        '보관함에서 사진을 길게 누르고 “이벤트 앨범 만들기”를 선택하면 비슷한 시간과 장소에서 찍은 사진을 앨범으로 저장해요.',
        '검색한 뒤 “검토”를 누르면 사진을 한 장씩 밀어 정리해요. 왼쪽은 삭제 표시, 오른쪽은 유지이고, 언제든 되돌릴 수 있어요. 확인하기 전에는 아무것도 삭제되지 않고, 격자로도 바꿀 수 있어요.',
        '오른쪽으로 밀어 유지한 사진은 이후 정리에 다시 나오지 않아요. 설정에서 되돌릴 수 있어요.',
        '이름을 붙인 대상은 사진 3장부터 추천하고, 고르지 않은 사진은 기억해요.',
        '누구나 최초 1회에 한해 100장까지 무료로 삭제, 앨범에 저장, 즐겨찾기, 가리기를 할 수 있어요. 그다음에는 하루 5장 대신 10장까지 무료예요.',
      ],
      es: [
        'Buscar por cara: pon nombre a una persona y PhotoAgent te sugiere más fotos suyas. Todo ocurre en tu dispositivo.',
        'Busca juntas una persona y una escena, como “Lucía en la playa”.',
        'Encuentra fotos por mes, fecha o día de la semana, como “junio”, “15 de agosto” o “el sábado pasado”.',
        'Mantén pulsada una foto en la Fototeca y elige “Crear álbum del evento” para guardar las fotos hechas hacia el mismo momento y lugar.',
        'Después de una búsqueda, toca Revisar y desliza foto a foto: a la izquierda la marcas para eliminar, a la derecha la conservas, y puedes deshacer cada paso. No se elimina nada hasta que lo confirmas, y puedes cambiar a la cuadrícula.',
        'Las fotos que deslizas a la derecha ya no vuelven a salir en las próximas limpiezas. Puedes recuperarlas en Ajustes.',
        'Las sugerencias de lo que nombras empiezan con 3 fotos y recuerdan las que descartas.',
        '100 fotos gratis para todos, una sola vez. Elimina, guarda en álbumes, marca como favoritas u oculta. Después, 10 al día en lugar de 5.',
      ],
      pt: [
        'Buscar pelo rosto: dê nome a uma pessoa, e o PhotoAgent sugere mais fotos dela. Tudo acontece no seu aparelho.',
        'Busque uma pessoa e uma cena juntas, como “Ana na praia”.',
        'Encontre fotos por mês, data ou dia da semana, como “junho”, “15 de agosto” ou “terça passada”.',
        'Toque e segure uma foto na Biblioteca e escolha “Criar Álbum do Evento” para salvar as fotos tiradas na mesma época e lugar.',
        'Depois de uma busca, toque em Revisar e deslize uma foto por vez: para a esquerda marca para apagar, para a direita mantém, e dá para desfazer cada passo. Nada é apagado até você confirmar, e você pode mudar para a grade.',
        'As fotos que você desliza para a direita não aparecem mais nas próximas limpezas. Dá para trazê-las de volta em Ajustes.',
        'As sugestões para o que você nomeia começam com 3 fotos e lembram as que ficaram de fora.',
        '100 fotos grátis para todos, uma única vez. Apague, salve em álbuns, favorite ou oculte. Depois, 10 por dia em vez de 5.',
      ],
      fr: [
        'Chercher par visage : nommez une personne, et PhotoAgent vous propose d’autres photos d’elle. Tout se passe sur votre appareil.',
        'Cherchez une personne et une scène ensemble, comme « Emma à la plage ».',
        'Retrouvez des photos par mois, date ou jour : « juin », « 15 août » ou « mardi dernier ».',
        'Touchez longuement une photo dans la Photothèque, puis « Créer un album de l’événement » pour réunir les photos prises à la même période et au même endroit.',
        'Après une recherche, touchez Vérifier et balayez les photos une à une : à gauche pour marquer à supprimer, à droite pour garder, et chaque geste peut être annulé. Rien n’est supprimé sans votre confirmation, et vous pouvez passer à la grille.',
        'Les photos balayées vers la droite ne reviennent plus dans les nettoyages suivants. Vous pouvez les rétablir dans Réglages.',
        'Les suggestions pour ce que vous nommez commencent à 3 photos et retiennent celles que vous écartez.',
        '100 photos offertes à tous, une seule fois, pour la suppression, l’ajout à un album ou aux favoris et le masquage. Ensuite, 10 par jour au lieu de 5.',
      ],
    },
  },
  {
    version: '1.1.1',
    date: '2026-12-24',
    notes: {
      en: [
        'A new look across the app and a new app icon. Illustrated Tidy up cards show what you can clear, and results appear as a wall of photos.',
        'Say what to leave out, such as “beach photos without people”.',
        'Videos play in the full-screen viewer: tap to play, scrub and mute.',
        'The introduction has a new practice step where you name a thing on drawn sample photos before using your own, and Library shows a one-time tip on naming a person or thing.',
        'Search, places, dates, albums and questions now work in Hindi, and short Portuguese requests are no longer read as Spanish.',
        'A button in the delete message turns off the 7-day protection for recent photos.',
      ],
      zh: [
        '全应用换了新外观和新的 App 图标。首页用插画卡片列出可以整理的照片，搜索结果排成一面照片墙。',
        '可以直接说不要什么，例如“没有人的海滩照片”。',
        '全屏查看时可以播放视频：点按播放、拖动进度、静音。',
        '引导里新增练习页，先在画出来的示例照片上给东西起名；图库里新增一次性提示，教你给人或物起名。',
        '印地语的搜索、地点、日期、相册和提问现在都能读懂，简短的葡萄牙语请求不再被当成西班牙语。',
        '删除提示里新增按钮，可关闭最近 7 天保护。',
      ],
      ja: [
        'アプリ全体が新しいデザインと新しいアイコンになりました。ホームではイラストのカードで整理できる写真がわかり、検索結果は写真の壁のように並びます。',
        '「人が写っていない海の写真」のように、除きたいものを指定して検索できます。',
        '全画面ビューアで動画を再生できます。タップで再生、スクラブ、ミュート。',
        'イントロに、描かれたサンプル写真で名前を付ける練習ページを追加しました。ライブラリには、人やモノに名前を付ける方法を一度だけ表示します。',
        'ヒンディー語の検索、場所、日付、アルバム、質問に対応し、短いポルトガル語がスペイン語と誤認されなくなりました。',
        '削除の確認メッセージに、直近 7 日間の保護をオフにするボタンを追加しました。',
      ],
      ko: [
        '앱 전체의 디자인과 앱 아이콘이 새로워졌습니다. 홈의 그림 카드에서 정리할 수 있는 사진을 확인하고, 검색 결과는 사진 벽처럼 볼 수 있습니다.',
        '“사람 없는 바다 사진”처럼 빼고 싶은 것을 말해 검색할 수 있습니다.',
        '전체 화면 보기에서 동영상을 재생할 수 있습니다. 탭하여 재생, 탐색, 음소거.',
        '소개에 그려진 샘플 사진으로 이름 붙이기를 연습하는 페이지가 추가되었고, 라이브러리에는 사람이나 사물에 이름을 붙이는 방법을 알려 주는 일회성 팁이 생겼습니다.',
        '힌디어 검색, 장소, 날짜, 앨범, 질문을 이해하며, 짧은 포르투갈어 요청이 스페인어로 잘못 인식되지 않습니다.',
        '삭제 안내 메시지에 최근 7일 보호를 끌 수 있는 버튼이 추가되었습니다.',
      ],
      pt: [
        'Novo visual, ícone, cartões de limpeza e resultados em mosaico. Peça “praia sem pessoas” para excluir elementos.',
        'Reproduza vídeos em tela cheia e pratique como dar nomes a objetos na introdução.',
        'As buscas aceitam hindi e reconhecem melhor pedidos curtos em português. Agora você pode desativar a proteção de 7 dias no aviso de exclusão.',
      ],
      es: [
        'Nuevo aspecto en toda la app y un nuevo icono. Las tarjetas ilustradas muestran lo que puedes ordenar y los resultados aparecen como un mural de fotos.',
        'Di qué quieres dejar fuera, por ejemplo «fotos de la playa sin personas».',
        'Los vídeos se reproducen en el visor a pantalla completa: toca para reproducir, desplaza y silencia.',
        'La introducción incluye un paso de práctica para poner nombres en fotos de muestra dibujadas, y la Biblioteca muestra una vez un consejo para nombrar una persona o cosa.',
        'Ahora se entienden en hindi la búsqueda, los lugares, las fechas, los álbumes y las preguntas, y las peticiones cortas en portugués ya no se leen como español.',
        'Un botón en el aviso de borrado desactiva la protección de 7 días de las fotos recientes.',
      ],
      fr: [
        'Nouveau look dans toute l’app et nouvelle icône. Des cartes illustrées montrent ce que vous pouvez trier, et les résultats s’affichent en mur de photos.',
        'Dites ce qu’il faut exclure, par exemple « photos de plage sans personnes ».',
        'Les vidéos se lisent dans la visionneuse plein écran : touchez pour lire, faites défiler et coupez le son.',
        'L’introduction propose une étape d’entraînement sur des photos d’exemple dessinées, et la Photothèque affiche une fois une astuce pour nommer une personne ou un objet.',
        'La recherche, les lieux, les dates, les albums et les questions fonctionnent en hindi, et les demandes courtes en portugais ne sont plus lues comme de l’espagnol.',
        'Un bouton dans le message de suppression désactive la protection de 7 jours des photos récentes.',
      ],
    },
  },
  {
    version: '1.1.0',
    date: '2026-12-19',
    notes: {
      en: [
        'New: teach PhotoAgent your own things. Show it a photo of your cat, name it Mochi, then just search for Mochi. It works for your car, your cooking or your figurines, and it all stays on your device.',
        'Find more by description, such as capybaras, corgis and macarons, and search by what’s in a photo even without Apple Intelligence. More Like This finds more photos of the same thing.',
        'Find analyzed photos in Spotlight. Vault photos are excluded.',
        'Select several search results to share, organize or review together. Select All leaves “possibly related” photos out.',
        'Pause and resume indexing large libraries, with clearer free allowance and trial terms and a steadier layout on iPad.',
      ],
      zh: [
        '新功能：教它认识你自己的东西。给它看一张你家猫的照片，取名「豆豆」，以后直接搜豆豆就行。你的车、你做的菜、你的手办都可以，全部在你的设备上完成。',
        '搜得更准：能找卡皮巴拉、柯基、马卡龙等几百个词，没有 Apple 智能也能按画面来搜。「找相似」能找回更多同类照片。',
        '在系统 Spotlight 里查找已分析的照片，保险箱里的照片除外。',
        '搜索结果支持多选，可批量分享、整理和查看。全选不会选中「可能相关」的照片。',
        '大图库索引可以暂停和继续，免费额度和试用条款更清楚，iPad 布局更稳定。',
      ],
      ja: [
        '新機能：自分のものを PhotoAgent に覚えてもらえます。猫の写真を見せて「もち」と名付ければ、あとは「もち」で検索するだけ。車、料理、フィギュアでも使えて、すべてデバイス上で完結します。',
        'カピバラ、コーギー、マカロンなど、言葉で見つかるものが増えました。Apple Intelligence がなくても、写真に写っているもので検索できます。「似た写真」で同じ被写体の写真がより多く見つかります。',
        '解析済みの写真を Spotlight で検索できます。保管庫の写真は対象外です。',
        '検索結果を複数選択して、まとめて共有、整理、確認できます。「すべて選択」には「関連しているかも」の写真は含まれません。',
        '大きなライブラリのインデックス作成を一時停止、再開できます。無料枠とお試し条件をわかりやすくし、iPad の表示も安定しました。',
      ],
      ko: [
        '새 기능: PhotoAgent에게 내 것을 가르쳐 주세요. 고양이 사진을 보여 주고 ‘모치’라고 이름을 붙이면, 다음부터는 모치라고 검색하면 됩니다. 내 차, 내가 만든 요리, 내 피규어도 되고 모두 기기 안에서 처리됩니다.',
        '카피바라, 웰시코기, 마카롱 등 설명으로 더 많은 것을 찾을 수 있고, Apple Intelligence가 없어도 사진 속 모습으로 검색할 수 있습니다. 비슷한 사진 찾기는 같은 대상의 사진을 더 많이 보여 줍니다.',
        '분석된 사진을 Spotlight에서 찾을 수 있습니다. 보관함(금고)에 있는 사진은 제외됩니다.',
        '검색 결과를 여러 장 선택해 한 번에 공유하고 정리하고 검토할 수 있습니다. ‘모두 선택’은 ‘관련될 수 있는’ 사진을 제외합니다.',
        '대용량 보관함의 색인 작업을 일시 정지하고 재개할 수 있습니다. 무료 한도와 체험 조건이 더 명확해지고 iPad 화면 배치도 안정되었습니다.',
      ],
      pt: [
        'Dê nomes a objetos e animais e use esses nomes nas buscas. Busque por descrição mesmo sem Apple Intelligence.',
        'Encontre fotos no Spotlight, exceto as do cofre. Selecione vários resultados e pause a indexação.',
        'Limites gratuitos e condições do teste mais claros. Melhorias no iPad.',
      ],
      es: [
        'Novedad: enséñale a PhotoAgent tus propias cosas. Muéstrale una foto de tu gato, ponle de nombre Mochi y después simplemente busca Mochi. También sirve con tu coche, tus platos o tus figuras, y todo se queda en tu dispositivo.',
        'Encuentra más por descripción, como capibaras, corgis y macarons, y busca por lo que se ve en la foto incluso sin Apple Intelligence. Fotos parecidas encuentra más fotos de lo mismo.',
        'Busca las fotos analizadas en Spotlight. Las de la caja fuerte quedan excluidas.',
        'Selecciona varios resultados para compartirlos, organizarlos o revisarlos a la vez. Seleccionar todo deja fuera las fotos “posiblemente relacionadas”.',
        'Pausa y reanuda la indexación de fototecas grandes, con un plan gratuito y una prueba explicados con más claridad y un diseño más estable en iPad.',
      ],
      fr: [
        'Nouveau : apprenez à PhotoAgent à reconnaître ce qui est à vous. Montrez-lui une photo de votre chat, nommez-le Moka, puis cherchez simplement Moka. Ça marche aussi pour votre voiture, vos plats ou vos figurines, et tout reste sur votre appareil.',
        'Trouvez plus de choses par description, comme des capybaras, des corgis et des macarons, et cherchez d’après ce que montre la photo, même sans Apple Intelligence. « Photos similaires » retrouve plus de photos du même sujet.',
        'Retrouvez les photos analysées dans Spotlight, sauf celles du coffre-fort.',
        'Sélectionnez plusieurs résultats pour les partager, les classer ou les vérifier ensemble. Tout sélectionner exclut les photos « peut-être liées ».',
        'Mettez en pause et reprenez l’indexation des grandes photothèques. L’offre gratuite et l’essai sont présentés plus clairement, et l’affichage est plus stable sur iPad.',
      ],
    },
  },
  {
    version: '1.0.5',
    date: '2026-12-14',
    notes: {
      en: [
        'Added 9 interface languages (Spanish, Italian, Portuguese, Japanese, Korean, Traditional Chinese, German, French, and Hindi), with localized example requests and subject tags.',
        'Smoother background indexing and search: Home’s index progress card collapses to one line, cleanup cards show saved counts right away without spinning, and search offers a one-tap refresh as more photos finish indexing.',
        'Streamlined onboarding and a unified Smart Search settings section to manage on-device search models in one place.',
      ],
      zh: [
        '新增 9 种界面语言（西班牙语、意大利语、巴西葡萄牙语、日语、韩语、繁体中文、德语、法语和印地语），并为首页示例请求与照片主题标签提供本地化显示。',
        '索引与搜图体验更流畅：首页索引进度默认折叠为紧凑一行，清理卡片直接显示已缓存的统计结果不再满屏转圈，索引推进后可一键刷新搜索结果。',
        '精简初次引导流程，并将端侧智能搜索模型统一归入设置中的「智能搜索」分组。',
      ],
      ja: [
        '新たに 9 つの表示言語（スペイン語、イタリア語、ポルトガル語、日本語、韓国語、繁体字中国語、ドイツ語、フランス語、ヒンディー語）に対応し、ホームの検索例やテーマタグもローカライズしました。',
        'バックグラウンドのインデックス作成と検索がよりスムーズになりました。進捗カードは 1 行に折りたたみでき、整理カードは保存済みの件数をすぐ表示し、解析が進むとワンタップで検索結果を更新できます。',
        'オンボーディングを簡潔にし、「設定」の「スマート検索」セクションでオンデバイス検索モデルをまとめて管理できるようになりました。',
      ],
      ko: [
        '9개 인터페이스 언어(스페인어, 이탈리아어, 브라질 포르투갈어, 일본어, 한국어, 번체 중국어, 독일어, 프랑스어, 힌디어)를 추가하고 홈 예시 요청과 주제 태그도 현지화했습니다.',
        '백그라운드 색인 및 검색 경험 개선: 홈 색인 진행 카드를 한 줄로 접을 수 있고, 정리 카드가 저장된 개수를 바로 표시하며, 더 많은 사진이 색인되면 탭 한 번으로 검색 결과를 새로 고칠 수 있습니다.',
        '온보딩 흐름을 간소화하고 설정의 ‘스마트 검색’ 섹션에서 온디바이스 검색 모델을 한곳에 모아 관리할 수 있습니다.',
      ],
      pt: [
        'A interface ganhou nove idiomas, incluindo português, com exemplos e etiquetas traduzidos.',
        'Acompanhe a indexação, atualize os resultados e gerencie os modelos de busca nos ajustes.',
      ],
      es: [
        'Añadimos 9 idiomas de interfaz (español, italiano, portugués de Brasil, japonés, coreano, chino tradicional, alemán, francés e hindi), con peticiones de ejemplo y etiquetas de temas adaptadas.',
        'Indexación y búsqueda en segundo plano más fluidas: la tarjeta de progreso de Inicio se contrae en una sola línea, las tarjetas de limpieza muestran al instante los conteos guardados y la búsqueda permite actualizar con un toque conforme avanza la indexación.',
        'Introducción simplificada y sección unificada de Búsqueda inteligente en Ajustes para gestionar en un solo lugar los modelos de búsqueda en el dispositivo.',
      ],
      fr: [
        'Ajout de 9 langues d’interface (espagnol, italien, portugais du Brésil, japonais, coréen, chinois traditionnel, allemand, français et hindi), avec exemples de requêtes et étiquettes de thèmes localisés.',
        'Indexation et recherche en arrière-plan plus fluides : la carte de progression sur l’accueil se replie sur une ligne, les cartes de tri affichent immédiatement les compteurs enregistrés et la recherche propose une actualisation en un geste à mesure que l’index avance.',
        'Présentation d’accueil simplifiée et réglages unifiés « Recherche intelligente » pour gérer au même endroit les modèles de recherche sur l’appareil.',
      ],
    },
  },
  {
    version: '1.0.4',
    date: '2026-12-09',
    notes: {
      en: [
        'New: Vault. Move photos with private information (such as IDs, bank cards, or passwords) into a passcode- and Face ID-protected vault encrypted on your iPhone.',
        'Open the vault from Library or Settings to view, share, put photos back into your library, or delete them for good. Nothing is uploaded.',
      ],
      zh: [
        '新增「保险箱」：可将证件、银行卡、密码截图等含隐私信息的照片移入受 6 位密码和面容 ID 保护的本地加密保险箱。',
        '可在「图库」或「设置」中打开保险箱，支持查看、分享、放回原图库或彻底删除，全程仅在本机完成，不会上传。',
      ],
      ja: [
        '新機能「保管庫」：身分証、銀行カード、パスワードなど個人情報を含む写真を、パスコードと Face ID で保護された iPhone 上の暗号化保管庫へ移動できます。',
        '「ライブラリ」や「設定」から保管庫を開き、閲覧・共有・ライブラリへの戻し・完全削除を行えます。データはアップロードされません。',
      ],
      ko: [
        '새 기능 ‘보관함(금고)’: 신분증, 은행 카드, 비밀번호 등 개인정보가 담긴 사진을 암호와 Face ID로 보호되는 iPhone 내 로컬 암호화 공간으로 옮길 수 있습니다.',
        '보관함 탭이나 설정에서 열어 사진을 보거나 공유하고, 사진 보관함으로 되돌리거나 영구 삭제할 수 있습니다. 아무것도 업로드되지 않습니다.',
      ],
      pt: [
        'Guarde fotos confidenciais no cofre criptografado do iPhone, protegido por código e Face ID.',
        'Abra o cofre na fototeca ou nos ajustes para ver, compartilhar, restaurar ou apagar as fotos definitivamente.',
      ],
      es: [
        'Nuevo: Caja fuerte. Mueve fotos con información privada (como documentos, tarjetas bancarias o contraseñas) a una caja fuerte cifrada en tu iPhone y protegida con código y Face ID.',
        'Ábrela desde Fototeca o Ajustes para verlas, compartirlas, devolverlas a tu fototeca o eliminarlas definitivamente. No se sube nada.',
      ],
      fr: [
        'Nouveau : Coffre-fort. Déplacez les photos contenant des informations sensibles (pièces d’identité, cartes bancaires, mots de passe) dans un coffre chiffré sur votre iPhone, protégé par code et Face ID.',
        'Ouvrez le coffre depuis la Photothèque ou les Réglages pour consulter, partager, remettre dans la photothèque ou supprimer définitivement vos photos. Rien n’est envoyé.',
      ],
    },
  },
  {
    version: '1.0.3',
    date: '2026-12-08',
    notes: {
      en: [
        'New: Memories. A few photos each day on a Home Screen widget, from this date in earlier years or from other times you may have forgotten.',
        'Tell it what you like: More like this, Show less, or put a day away. It learns on your iPhone; nothing is uploaded.',
        'Selfies taken with other camera apps, such as WeChat’s, now show up when you search for selfies.',
      ],
      zh: [
        '新增「回忆」：主屏幕小组件每天推荐几张照片，有往年今天拍的，也有你可能已经忘了的。',
        '告诉它你喜欢什么：多看这种、少看这种，或者把某一天先收起来。只在 iPhone 上学习，不会上传。',
        '用微信等其他 App 的相机拍的自拍，现在搜“自拍”也能找到。',
      ],
      ja: [
        '新機能「思い出」：ホーム画面のウィジェットに毎日数枚の写真を表示します。過去の同じ日の写真や、忘れていたかもしれない写真から選びます。',
        '好みを伝えられます：「似た写真をもっと」「少なめに」、またはその日をしばらく非表示に。学習は iPhone 上だけで行われ、アップロードされません。',
        'WeChat など他のカメラアプリで撮った自撮りも、「自撮り」で検索できるようになりました。',
      ],
      ko: [
        '새 기능 "추억": 홈 화면 위젯에 매일 사진 몇 장을 보여 줍니다. 지난 해 같은 날의 사진이나 잊고 있던 사진에서 골라 줍니다.',
        '취향을 알려 주세요: 이런 사진 더 보기, 덜 보기, 또는 그날을 잠시 숨기기. iPhone에서만 학습하며 업로드하지 않습니다.',
        'WeChat 등 다른 카메라 앱으로 찍은 셀카도 이제 "셀카"로 검색할 수 있습니다.',
      ],
      pt: [
        'Veja lembranças de outros anos no widget da tela de início e escolha o que ver com mais frequência.',
        'A busca por selfies inclui fotos tiradas com outros apps, como o WeChat.',
      ],
      es: [
        'Nuevo: Recuerdos. Unas cuantas fotos cada día en un widget de la pantalla de inicio, de esta fecha en años anteriores o de momentos que quizá habías olvidado.',
        'Dile lo que te gusta: Más como esta, Mostrar menos o guardar un día por un tiempo. Aprende en tu iPhone; no se sube nada.',
        'Los selfies hechos con otras apps de cámara, como la de WeChat, ahora aparecen al buscar selfies.',
      ],
      fr: [
        'Nouveau : Souvenirs. Quelques photos chaque jour dans un widget de l’écran d’accueil, prises à cette date les années précédentes ou à des moments que vous aviez peut-être oubliés.',
        'Dites-lui ce que vous aimez : Plus comme celle-ci, Moins souvent, ou mettre une journée de côté. Il apprend sur votre iPhone ; rien n’est envoyé.',
        'Les selfies pris avec d’autres apps photo, comme celle de WeChat, apparaissent désormais quand vous cherchez des selfies.',
      ],
    },
  },
  {
    version: '1.0.2',
    date: '2026-12-06',
    notes: {
      en: [
        'PhotoAgent Pro: a yearly subscription with a one-week free trial, or a one-time lifetime purchase. The free version lets you act on 5 photos a day.',
        'Bug fixes and general improvements.',
      ],
      zh: [
        'PhotoAgent Pro：年订阅（含 7 天免费试用），或一次性买断永久使用。免费版每天可以处理 5 张照片。',
        '修复问题，并改进使用体验。',
      ],
      ja: [
        'PhotoAgent Pro：1 週間の無料トライアル付きの年間サブスクリプション、または買い切りの永久ライセンス。無料版では 1 日 5 枚まで操作できます。',
        '不具合の修正と全般的な改善を行いました。',
      ],
      ko: [
        'PhotoAgent Pro: 1주 무료 체험이 포함된 연간 구독 또는 한 번 구매로 평생 이용. 무료 버전은 하루 5장까지 처리할 수 있습니다.',
        '오류를 수정하고 전반적인 사용성을 개선했습니다.',
      ],
      pt: [
        'O PhotoAgent Pro oferece assinatura anual com uma semana de teste grátis ou compra vitalícia. A versão gratuita permite alterar 5 fotos por dia.',
        'Correções e melhorias gerais.',
      ],
      es: [
        'PhotoAgent Pro: suscripción anual con una semana de prueba gratis, o compra única de por vida. La versión gratuita permite actuar sobre 5 fotos al día.',
        'Correcciones de errores y mejoras generales.',
      ],
      fr: [
        'PhotoAgent Pro : un abonnement annuel avec une semaine d’essai gratuit, ou un achat unique à vie. La version gratuite permet d’agir sur 5 photos par jour.',
        'Corrections de bogues et améliorations générales.',
      ],
    },
  },
  {
    version: '1.0.1',
    date: '2026-12-01',
    notes: {
      en: [
        'Search for text inside photos, such as a store name printed on a receipt.',
        'Find photos by describing them in a full sentence. Download the optional Precise descriptions model in Settings to use this feature.',
        'Search and thumbnails are more responsive when Low Power Mode is on.',
        'Bug fixes and general improvements.',
      ],
      zh: [
        '可以搜索照片里的文字，比如小票上印的店名。',
        '可以用一句完整的话描述你想找的照片。使用前，请在设置里下载可选的「精准描述」模型。',
        '开启低电量模式时，搜索和缩略图加载更流畅。',
        '修复问题，并改进使用体验。',
      ],
      ja: [
        'レシートに印字された店名など、写真に写っている文字で検索できます。',
        '探したい写真を一文で説明して検索できます。この機能を使うには、設定でオプションの高精度説明モデルをダウンロードしてください。',
        '低電力モードでも、検索やサムネイルの表示がスムーズになりました。',
        '不具合の修正と全般的な改善を行いました。',
      ],
      ko: [
        '영수증에 인쇄된 상점 이름처럼 사진 속의 텍스트를 검색할 수 있습니다.',
        '찾고 싶은 사진을 문장으로 설명해 검색할 수 있습니다. 이 기능을 사용하려면 설정에서 선택 사항인 정밀 설명 모델을 다운로드하세요.',
        '저전력 모드에서 검색과 썸네일 표시가 더 빨라졌습니다.',
        '오류를 수정하고 전반적인 사용성을 개선했습니다.',
      ],
      pt: [
        'Busque texto dentro de fotos, como o nome de uma loja em um recibo.',
        'Baixe o modelo opcional de descrições precisas nos ajustes para buscar com frases completas.',
        'Busca e miniaturas mais rápidas no modo de pouca energia.',
      ],
      es: [
        'Busca texto dentro de las fotos, como el nombre de una tienda impreso en un recibo.',
        'Encuentra fotos describiéndolas con una frase completa. Para usar esta función, descarga el modelo opcional de descripciones precisas en Ajustes.',
        'La búsqueda y las miniaturas responden mejor en el modo de bajo consumo.',
        'Correcciones de errores y mejoras generales.',
      ],
      fr: [
        'Recherchez du texte dans vos photos, par exemple le nom d’un magasin imprimé sur un reçu.',
        'Retrouvez une photo en la décrivant avec une phrase complète. Pour utiliser cette fonction, téléchargez le modèle facultatif de descriptions précises dans les réglages.',
        'La recherche et les vignettes réagissent plus rapidement en mode économie d’énergie.',
        'Corrections de bogues et améliorations générales.',
      ],
    },
  },
];

export const changelog: Record<Locale, Changelog> = {
  en: {
    title: 'Changelog',
    back: 'Back to PhotoAgent',
    description: 'See what changed in each version of PhotoAgent.',
    upcoming: 'Coming soon',
    initial: 'First App Store release.',
  },
  zh: {
    title: '更新日志',
    back: '返回 PhotoAgent',
    description: '查看 PhotoAgent 各版本的更新内容。',
    upcoming: '即将推出',
    initial: '首次在 App Store 上架。',
  },
  ja: {
    title: '更新履歴',
    back: 'PhotoAgent に戻る',
    description: 'PhotoAgent のバージョンごとの変更点をご紹介します。',
    upcoming: '近日公開',
    initial: 'App Store で初公開。',
  },
  ko: {
    title: '업데이트 내역',
    back: 'PhotoAgent로 돌아가기',
    description: 'PhotoAgent의 버전별 변경 사항을 확인하세요.',
    upcoming: '곧 출시',
    initial: 'App Store에 처음 출시했습니다.',
  },
  pt: {
    title: 'Histórico de versões',
    back: 'Voltar ao PhotoAgent',
    description: 'Veja o que mudou em cada versão do PhotoAgent.',
    upcoming: 'Em breve',
    initial: 'Primeira versão na App Store.',
  },
  es: {
    title: 'Historial de cambios',
    back: 'Volver a PhotoAgent',
    description: 'Consulta las novedades de cada versión de PhotoAgent.',
    upcoming: 'Próximamente',
    initial: 'Primera versión en el App Store.',
  },
  fr: {
    title: 'Notes de version',
    back: 'Retour à PhotoAgent',
    description: 'Découvrez les nouveautés de chaque version de PhotoAgent.',
    upcoming: 'Bientôt disponible',
    initial: 'Première version sur l’App Store.',
  },
};
