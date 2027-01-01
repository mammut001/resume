import type { Locale } from './site';

/** The free tip log at /lifemint/<lang>/tip-tracker: what people who search for a way to record tips find. */
export const TIP_TRACKER_SUBPATH = '/tip-tracker';
export const TIP_TRACKER_DATE = '2026-12-31';

export type TipLogCopy = {
  date: string;
  hours: string;
  cash: string;
  card: string;
  tipOut: string;
  net: string;
  remove: string;
  add: string;
  download: string;
  clear: string;
  clearConfirm: string;
  totalTips: string;
  totalHours: string;
  perHour: string;
  saved: string;
};

export type TipTrackerCopy = {
  metaTitle: string;
  metaDescription: string;
  /** The link to this page from the home page and the footer. */
  link: string;
  title: string;
  lead: string;
  log: TipLogCopy;
  what: { title: string; items: { title: string; desc: string }[] };
  rules: { title: string; note: string; items: { place: string; text: string; source: string; url: string }[] };
  faqTitle: string;
  faq: { q: string; a: string }[];
  app: { title: string; desc: string };
};

const IRS = 'https://www.irs.gov/businesses/small-businesses-self-employed/tip-recordkeeping-and-reporting';
const CRA_EN = 'https://www.canada.ca/en/revenue-agency/campaigns/track-report-tips-gratuities.html';
const CRA_FR = 'https://www.canada.ca/fr/agence-revenu/campagnes/suivi-declaration-pourboires-gratifications/pourboires-gratifications-imposables.html';
const RQ = 'https://www.revenuquebec.ca/fr/citoyens/votre-situation/employe-au-pourboire-avantages-et-obligations';

export const tipTracker: Record<Locale, TipTrackerCopy> = {
  en: {
    metaTitle: 'Free Tip Tracker for Servers and Bartenders | LifeMint',
    metaDescription: 'Log cash tips, card tips, tip-out and hours in a free online tip tracker. See your tips per hour and download a spreadsheet. No account, and nothing leaves your browser.',
    link: 'Free tip tracker',
    title: 'Free tip tracker',
    lead: 'Write down what you made after each shift. The log adds up your tips, takes off your tip-out and shows your tips per hour.',
    log: {
      date: 'Date', hours: 'Hours', cash: 'Cash tips', card: 'Card tips', tipOut: 'Tip-out', net: 'You keep',
      remove: 'Remove this shift', add: 'Add a shift', download: 'Download spreadsheet (CSV)', clear: 'Clear the log',
      clearConfirm: 'Tap again to clear every shift',
      totalTips: 'Tips you keep', totalHours: 'Hours', perHour: 'Tips per hour',
      saved: 'The log is saved in this browser only. Nothing is sent to us. Tips per hour counts only the shifts that have hours.',
    },
    what: {
      title: 'What to write down after a shift',
      items: [
        { title: 'Cash tips', desc: 'Count them before you leave. Cash is the part nobody else records for you.' },
        { title: 'Card tips', desc: 'Keep them separate from cash. They often reach you with your paycheck, and you can check them against it.' },
        { title: 'Tip-out', desc: 'Note what you gave to bussers, hosts and the bar, so you know what you really kept.' },
        { title: 'Hours', desc: 'A $150 night over four hours is better than a $180 night over eight. Hours are what show it.' },
      ],
    },
    rules: {
      title: 'Do you have to keep a record of tips?',
      note: 'This is a short summary, not tax advice. The linked pages have the full rules.',
      items: [
        { place: 'United States', text: 'The IRS asks employees to keep a daily record of tips. Cash tips of $20 or more in a month from one employer must be reported to that employer by the 10th of the next month.', source: 'IRS: Tip recordkeeping and reporting', url: IRS },
        { place: 'Canada', text: 'Tips are taxable income. The CRA asks you to keep a log of tips you get directly from customers.', source: 'Canada Revenue Agency: Tips and gratuities', url: CRA_EN },
        { place: 'Quebec', text: 'In restaurants, bars and hotels covered by the tip rules, you declare your tips to your employer in writing at the end of each pay period.', source: 'Revenu Québec: Tipped employees (in French)', url: RQ },
      ],
    },
    faqTitle: 'Questions',
    faq: [
      { q: 'How do I work out my tips per hour?', a: 'Add your cash and card tips, take off your tip-out, and divide by the hours you worked. For example, $160 in tips minus a $20 tip-out over 7 hours is $20 per hour.' },
      { q: 'Can I open the log in Excel or Google Sheets?', a: 'Yes. Download the CSV file and open it in Excel, Numbers or Google Sheets.' },
      { q: 'Is there an iPhone app for this?', a: 'Yes. LifeMint logs tips and shifts on iPhone, iPad and Apple Watch. Logging tips is free and needs no account.' },
    ],
    app: { title: 'Keep it on your phone', desc: 'LifeMint logs tips with your shifts on iPhone. With Pro, it adds your paycheck and shows your real hourly rate.' },
  },
  fr: {
    metaTitle: 'Suivi des pourboires gratuit pour serveurs | LifeMint',
    metaDescription: 'Notez vos pourboires en espèces et par carte, le partage et vos heures dans un suivi gratuit en ligne. Voyez vos pourboires par heure et téléchargez un tableau. Sans compte.',
    link: 'Suivi des pourboires gratuit',
    title: 'Suivi des pourboires gratuit',
    lead: 'Notez ce que vous avez reçu après chaque quart. Le tableau additionne vos pourboires, retire la part que vous redonnez et affiche vos pourboires par heure.',
    log: {
      date: 'Date', hours: 'Heures', cash: 'Espèces', card: 'Carte', tipOut: 'Part redonnée', net: 'Vous gardez',
      remove: 'Retirer ce quart', add: 'Ajouter un quart', download: 'Télécharger le tableau (CSV)', clear: 'Tout effacer',
      clearConfirm: 'Touchez encore pour tout effacer',
      totalTips: 'Pourboires gardés', totalHours: 'Heures', perHour: 'Pourboires par heure',
      saved: 'Le tableau est enregistré dans ce navigateur seulement. Rien ne nous est envoyé. Les pourboires par heure comptent seulement les quarts où vous avez noté des heures.',
    },
    what: {
      title: 'Quoi noter après un quart',
      items: [
        { title: 'Pourboires en espèces', desc: 'Comptez-les avant de partir. C’est la partie que personne d’autre ne note pour vous.' },
        { title: 'Pourboires par carte', desc: 'Notez-les à part. Ils arrivent souvent avec la paie, et vous pourrez vérifier le montant.' },
        { title: 'Partage', desc: 'Notez ce que vous redonnez aux commis, à l’accueil et au bar, pour savoir ce que vous gardez vraiment.' },
        { title: 'Heures', desc: 'Un soir à 150 $ en quatre heures vaut mieux qu’un soir à 180 $ en huit heures. Ce sont les heures qui le montrent.' },
      ],
    },
    rules: {
      title: 'Faut-il tenir un registre de ses pourboires ?',
      note: 'Ceci est un court résumé, pas un conseil fiscal, et ce tableau n’est pas un formulaire officiel. Les pages liées donnent les règles complètes.',
      items: [
        { place: 'Québec', text: 'Dans les restaurants, bars et hôtels visés par les mesures sur les pourboires, vous déclarez vos pourboires par écrit à votre employeur à la fin de chaque période de paie. Le formulaire TP-1019.4 sert à cela.', source: 'Revenu Québec : Employé au pourboire', url: RQ },
        { place: 'Canada', text: 'Les pourboires sont imposables. L’ARC demande de garder un registre de ceux que les clients vous remettent directement.', source: 'Agence du revenu du Canada : Pourboires et gratifications', url: CRA_FR },
        { place: 'États-Unis', text: 'L’IRS demande aux employés de noter leurs pourboires chaque jour. À partir de 20 $ en espèces par mois chez un employeur, il faut les lui déclarer au plus tard le 10 du mois suivant.', source: 'IRS : Tip recordkeeping and reporting (en anglais)', url: IRS },
      ],
    },
    faqTitle: 'Questions',
    faq: [
      { q: 'Comment calculer mes pourboires par heure ?', a: 'Additionnez les espèces et la carte, retirez la part redonnée, puis divisez par les heures travaillées. Par exemple, 160 $ moins 20 $ de partage sur 7 heures donnent 20 $ par heure.' },
      { q: 'Puis-je ouvrir le tableau dans Excel ou Google Sheets ?', a: 'Oui. Téléchargez le fichier CSV et ouvrez-le dans Excel, Numbers ou Google Sheets.' },
      { q: 'Y a-t-il une app iPhone pour noter ses pourboires ?', a: 'Oui. LifeMint note les pourboires et les quarts sur iPhone, iPad et Apple Watch. Noter ses pourboires est gratuit et sans compte.' },
    ],
    app: { title: 'Gardez-le sur votre téléphone', desc: 'LifeMint note vos pourboires avec vos quarts sur iPhone. Avec Pro, elle ajoute votre paie et montre votre vrai taux horaire.' },
  },
  zh: {
    metaTitle: '小费记录表：免费在线记小费、算时薪 | LifeMint',
    metaDescription: '免费的在线小费记录表。记下现金小费、刷卡小费、分出去的小费和工时，自动算出每小时小费，还能下载表格。无需注册，数据只留在你的浏览器里。',
    link: '免费小费记录表',
    title: '免费小费记录表',
    lead: '每次下班记一行。表格会自动加总小费，扣掉分给同事的部分，再算出你每小时拿到多少小费。',
    log: {
      date: '日期', hours: '工时', cash: '现金小费', card: '刷卡小费', tipOut: '分给同事', net: '自己留下',
      remove: '删除这一行', add: '加一个班次', download: '下载表格（CSV）', clear: '清空记录',
      clearConfirm: '再点一次就清空全部',
      totalTips: '留下的小费', totalHours: '工时', perHour: '每小时小费',
      saved: '记录只保存在这个浏览器里，不会发给我们。每小时小费只计算填了工时的班次。',
    },
    what: {
      title: '下班后要记什么',
      items: [
        { title: '现金小费', desc: '离店前数好。这部分没有别人会替你记。' },
        { title: '刷卡小费', desc: '和现金分开记。它常常跟工资一起发，到时可以对一下数目。' },
        { title: '分给同事的小费', desc: '记下分给传菜、带位和吧台的钱，才知道自己真正留下多少。' },
        { title: '工时', desc: '四小时赚 150 块，比八小时赚 180 块划算。有了工时才看得出来。' },
      ],
    },
    rules: {
      title: '小费一定要记录吗？',
      note: '这里只是简单整理，不是税务建议。完整规定请看链接里的官方页面。',
      items: [
        { place: '美国', text: '美国国税局（IRS）要求员工每天记录小费。一个月内从同一雇主处收到的现金小费满 20 美元，就要在下个月 10 日前向雇主申报。', source: 'IRS：小费记录与申报（英文）', url: IRS },
        { place: '加拿大', text: '小费属于应税收入。加拿大税务局（CRA）要求你记录顾客直接给你的小费。', source: '加拿大税务局：小费（英文）', url: CRA_EN },
        { place: '魁北克', text: '在适用小费规定的餐厅、酒吧和酒店工作，每个工资周期结束时要向雇主书面申报小费。', source: '魁北克税务局：小费员工（法文）', url: RQ },
      ],
    },
    faqTitle: '常见问题',
    faq: [
      { q: '每小时小费怎么算？', a: '现金小费加刷卡小费，减去分给同事的部分，再除以工时。比如小费 160 元，分出去 20 元，做了 7 小时，就是每小时 20 元。' },
      { q: '能用 Excel 或 Google 表格打开吗？', a: '可以。下载 CSV 文件后，用 Excel、Numbers 或 Google 表格打开。' },
      { q: '有没有记小费的 iPhone App？', a: '有。LifeMint 可以在 iPhone、iPad 和 Apple Watch 上使用，能记小费和班次。记小费免费，也不用注册账号。' },
    ],
    app: { title: '用手机记更方便', desc: 'LifeMint 在 iPhone 上把小费和班次记在一起。开通 Pro 后还能加上工资单，算出真实时薪。' },
  },
  ja: {
    metaTitle: 'チップ記録表：無料でチップと時給を計算 | LifeMint',
    metaDescription: '現金チップ、カードのチップ、分配した額、勤務時間を記録できる無料のオンライン表です。1時間あたりのチップを計算し、表をダウンロードできます。アカウント不要。',
    link: '無料のチップ記録表',
    title: '無料のチップ記録表',
    lead: '勤務のあとに1行ずつ記録してください。チップを合計し、分配した額を引いて、1時間あたりのチップを表示します。',
    log: {
      date: '日付', hours: '勤務時間', cash: '現金チップ', card: 'カードのチップ', tipOut: '分配した額', net: '手元に残る額',
      remove: 'この勤務を削除', add: '勤務を追加', download: '表をダウンロード（CSV）', clear: '記録を消去',
      clearConfirm: 'もう一度押すとすべて消去します',
      totalTips: '残ったチップ', totalHours: '勤務時間', perHour: '1時間あたりのチップ',
      saved: '記録はこのブラウザにだけ保存され、送信されません。1時間あたりのチップは、勤務時間を入力した日だけで計算します。',
    },
    what: {
      title: '勤務のあとに記録すること',
      items: [
        { title: '現金チップ', desc: '店を出る前に数えましょう。現金は、ほかの誰も記録してくれません。' },
        { title: 'カードのチップ', desc: '現金とは分けて記録します。給料と一緒に支払われることが多く、あとで金額を確認できます。' },
        { title: '分配した額', desc: 'ほかのスタッフに渡した額も書いておくと、実際に残った額がわかります。' },
        { title: '勤務時間', desc: '4時間で150ドルの日は、8時間で180ドルの日より割のよい日です。時間がわかると比べられます。' },
      ],
    },
    rules: {
      title: 'チップの記録は必要ですか？',
      note: '簡単なまとめであり、税務上の助言ではありません。詳しい規則はリンク先の公式ページをご覧ください。',
      items: [
        { place: 'アメリカ', text: 'IRS は従業員に、チップを毎日記録するよう求めています。1つの雇用主のもとで受け取った現金チップが月20ドル以上なら、翌月10日までに雇用主へ申告します。', source: 'IRS：チップの記録と申告（英語）', url: IRS },
        { place: 'カナダ', text: 'チップは課税対象の収入です。CRA は、客から直接受け取ったチップを記録するよう求めています。', source: 'カナダ歳入庁：チップ（英語）', url: CRA_EN },
        { place: 'ケベック州', text: 'チップの規則が適用されるレストラン、バー、ホテルでは、給与期間の終わりごとに、チップを書面で雇用主に申告します。', source: 'ケベック州歳入庁：チップを受け取る従業員（フランス語）', url: RQ },
      ],
    },
    faqTitle: 'よくある質問',
    faq: [
      { q: '1時間あたりのチップはどう計算しますか？', a: '現金とカードのチップを足し、分配した額を引いて、勤務時間で割ります。たとえばチップ160ドル、分配20ドル、7時間勤務なら、1時間あたり20ドルです。' },
      { q: 'Excel や Google スプレッドシートで開けますか？', a: 'はい。CSV ファイルをダウンロードして、Excel、Numbers、Google スプレッドシートで開けます。' },
      { q: 'チップを記録できる iPhone アプリはありますか？', a: 'はい。LifeMint は iPhone、iPad、Apple Watch でチップとシフトを記録できます。チップの記録は無料で、アカウントも不要です。' },
    ],
    app: { title: 'スマートフォンで続ける', desc: 'LifeMint なら、iPhone でチップをシフトと一緒に記録できます。Pro では給料も加えて、本当の時給がわかります。' },
  },
  ko: {
    metaTitle: '팁 기록표: 무료로 팁과 시급 계산 | LifeMint',
    metaDescription: '현금 팁, 카드 팁, 나눠 준 팁, 근무 시간을 적는 무료 온라인 기록표입니다. 시간당 팁을 계산하고 표를 내려받을 수 있습니다. 계정이 필요 없습니다.',
    link: '무료 팁 기록표',
    title: '무료 팁 기록표',
    lead: '근무가 끝날 때마다 한 줄씩 적으세요. 팁을 더하고 나눠 준 금액을 뺀 뒤 시간당 팁을 보여 줍니다.',
    log: {
      date: '날짜', hours: '근무 시간', cash: '현금 팁', card: '카드 팁', tipOut: '나눠 준 팁', net: '내 몫',
      remove: '이 근무 삭제', add: '근무 추가', download: '표 내려받기(CSV)', clear: '기록 지우기',
      clearConfirm: '한 번 더 누르면 모두 지워집니다',
      totalTips: '내 몫의 팁', totalHours: '근무 시간', perHour: '시간당 팁',
      saved: '기록은 이 브라우저에만 저장되며 전송되지 않습니다. 시간당 팁은 근무 시간을 적은 날만 계산합니다.',
    },
    what: {
      title: '근무 후에 적을 것',
      items: [
        { title: '현금 팁', desc: '퇴근하기 전에 세어 두세요. 현금은 다른 누구도 대신 기록해 주지 않습니다.' },
        { title: '카드 팁', desc: '현금과 따로 적으세요. 급여와 함께 들어오는 경우가 많아 나중에 금액을 맞춰 볼 수 있습니다.' },
        { title: '나눠 준 팁', desc: '다른 직원에게 준 금액을 적어 두면 실제로 남은 금액을 알 수 있습니다.' },
        { title: '근무 시간', desc: '4시간에 150달러를 번 날이 8시간에 180달러를 번 날보다 낫습니다. 시간을 적어야 비교할 수 있습니다.' },
      ],
    },
    rules: {
      title: '팁을 꼭 기록해야 하나요?',
      note: '간단한 요약이며 세무 조언이 아닙니다. 전체 규정은 링크된 공식 페이지에서 확인하세요.',
      items: [
        { place: '미국', text: 'IRS는 직원에게 팁을 매일 기록하도록 합니다. 한 고용주에게서 일하며 받은 현금 팁이 한 달에 20달러 이상이면 다음 달 10일까지 고용주에게 신고해야 합니다.', source: 'IRS: 팁 기록과 신고(영어)', url: IRS },
        { place: '캐나다', text: '팁은 과세 소득입니다. CRA는 손님에게서 직접 받은 팁을 기록하도록 합니다.', source: '캐나다 국세청: 팁(영어)', url: CRA_EN },
        { place: '퀘벡', text: '팁 규정이 적용되는 식당, 바, 호텔에서는 급여 기간이 끝날 때마다 팁을 고용주에게 서면으로 신고합니다.', source: '퀘벡 국세청: 팁을 받는 직원(프랑스어)', url: RQ },
      ],
    },
    faqTitle: '자주 묻는 질문',
    faq: [
      { q: '시간당 팁은 어떻게 계산하나요?', a: '현금 팁과 카드 팁을 더하고 나눠 준 금액을 뺀 뒤 근무 시간으로 나눕니다. 예를 들어 팁 160달러에서 20달러를 나눠 주고 7시간 일했다면 시간당 20달러입니다.' },
      { q: 'Excel이나 Google 스프레드시트에서 열 수 있나요?', a: '네. CSV 파일을 내려받아 Excel, Numbers, Google 스프레드시트에서 열면 됩니다.' },
      { q: '팁을 기록하는 iPhone 앱이 있나요?', a: '네. LifeMint는 iPhone, iPad, Apple Watch에서 팁과 근무를 기록합니다. 팁 기록은 무료이고 계정도 필요 없습니다.' },
    ],
    app: { title: '휴대폰에서 이어서 기록하세요', desc: 'LifeMint는 iPhone에서 팁을 근무와 함께 기록합니다. Pro에서는 급여까지 더해 실제 시급을 보여 줍니다.' },
  },
  es: {
    metaTitle: 'Registro de propinas gratis para meseros | LifeMint',
    metaDescription: 'Anota propinas en efectivo y con tarjeta, lo que repartes y tus horas en un registro gratis en línea. Mira tus propinas por hora y descarga la hoja. Sin cuenta.',
    link: 'Registro de propinas gratis',
    title: 'Registro de propinas gratis',
    lead: 'Anota lo que ganaste después de cada turno. El registro suma tus propinas, resta lo que repartes y muestra tus propinas por hora.',
    log: {
      date: 'Fecha', hours: 'Horas', cash: 'Efectivo', card: 'Tarjeta', tipOut: 'Lo que repartes', net: 'Te quedas',
      remove: 'Quitar este turno', add: 'Agregar un turno', download: 'Descargar hoja (CSV)', clear: 'Borrar el registro',
      clearConfirm: 'Toca otra vez para borrar todo',
      totalTips: 'Propinas que te quedas', totalHours: 'Horas', perHour: 'Propinas por hora',
      saved: 'El registro se guarda solo en este navegador. No se nos envía nada. Las propinas por hora cuentan solo los turnos con horas.',
    },
    what: {
      title: 'Qué anotar después de un turno',
      items: [
        { title: 'Propinas en efectivo', desc: 'Cuéntalas antes de irte. Es la parte que nadie más anota por ti.' },
        { title: 'Propinas con tarjeta', desc: 'Anótalas aparte. Muchas veces llegan con tu pago, y así puedes revisar el monto.' },
        { title: 'Lo que repartes', desc: 'Anota lo que das a ayudantes, anfitriones y la barra, para saber cuánto te quedó.' },
        { title: 'Horas', desc: 'Una noche de $150 en cuatro horas es mejor que una de $180 en ocho. Las horas lo muestran.' },
      ],
    },
    rules: {
      title: '¿Hay que llevar un registro de propinas?',
      note: 'Este es un resumen corto, no un consejo fiscal. Las páginas enlazadas tienen las reglas completas.',
      items: [
        { place: 'Estados Unidos', text: 'El IRS pide a los empleados anotar sus propinas cada día. Si recibes $20 o más en efectivo en un mes con un empleador, debes reportárselas a más tardar el día 10 del mes siguiente.', source: 'IRS: Registro y reporte de propinas (en inglés)', url: IRS },
        { place: 'Canadá', text: 'Las propinas son ingresos que pagan impuestos. La CRA pide llevar un registro de las que recibes directamente de los clientes.', source: 'Agencia de Ingresos de Canadá: Propinas (en inglés)', url: CRA_EN },
        { place: 'Quebec', text: 'En los restaurantes, bares y hoteles sujetos a las reglas de propinas, las declaras por escrito a tu empleador al final de cada período de pago.', source: 'Revenu Québec: Empleados con propinas (en francés)', url: RQ },
      ],
    },
    faqTitle: 'Preguntas',
    faq: [
      { q: '¿Cómo calculo mis propinas por hora?', a: 'Suma el efectivo y la tarjeta, resta lo que repartes y divide entre las horas trabajadas. Por ejemplo, $160 menos $20 repartidos en 7 horas son $20 por hora.' },
      { q: '¿Puedo abrir el registro en Excel o Google Sheets?', a: 'Sí. Descarga el archivo CSV y ábrelo en Excel, Numbers o Google Sheets.' },
      { q: '¿Hay una app de iPhone para anotar propinas?', a: 'Sí. LifeMint registra propinas y turnos en iPhone, iPad y Apple Watch. Anotar propinas es gratis y no pide cuenta.' },
    ],
    app: { title: 'Llévalo en tu teléfono', desc: 'LifeMint registra tus propinas con tus turnos en iPhone. Con Pro, suma tu pago y muestra tu tarifa real por hora.' },
  },
};
