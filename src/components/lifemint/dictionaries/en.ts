/** The words on the LifeMint pages. Terms (work profile, hourly rate, reconciliation) follow the app's own strings. */
export type Point = { title: string; desc: string };
export type DomainId = 'focus' | 'earn' | 'spend' | 'move';

export type Dictionary = {
  metadata: { title: string; description: string; ogTitle: string; ogDescription: string };
  navbar: {
    features: string;
    tryDemo: string;
    download: string;
    changelog: string;
    /** The skip link and the theme button, added on the cv site. */
    skip: string;
    theme: string;
    menu: string;
  };
  changelogPage: {
    title: string;
    description: string;
    noReleases: string;
    releases: string;
    commits: string;
    viewOnAppStore: string;
  };
  hero: { title: string; description: string; appStore: string; tryIt: string; facts: string[]; shotAlt: string };
  rate: {
    title: string;
    description: string;
    hours: string;
    hoursUnit: string;
    paycheck: string;
    tips: string;
    withTips: string;
    paycheckOnly: string;
    perHour: string;
    /** {p} is the share of tips in percent: the height of the water in the card. */
    share: string;
    noHours: string;
    note: string;
  };
  pay: {
    title: string;
    description: string;
    shots: { tips: Point; jobs: Point; week: Point };
    more: Point[];
  };
  day: { title: string; description: string; homeAlt: string; items: { id: DomainId; title: string; desc: string }[] };
  news: { title: string; items: Point[]; all: string };
  watch: { title: string; description: string; points: Point[]; watchAlt: string };
  pro: {
    title: string;
    description: string;
    price: string;
    freeTitle: string;
    free: string[];
    proTitle: string;
    proItems: string[];
    footnote: string;
  };
  download: { title: string; description: string; appStore: string; footnote: string };
  footer: {
    description: string;
    product: string;
    support: string;
    features: string;
    tryDemo: string;
    changelog: string;
    copyright: string;
    privacyPolicy: string;
    supportPage: string;
    language: string;
  };
};

export const en: Dictionary = {
  metadata: {
    title: "LifeMint: tips, shifts and your real hourly rate",
    description: "LifeMint is for servers, bartenders and anyone working shifts for tips. Log shifts and tips, add your paycheck, and see what you really make per hour. iPhone, iPad and Apple Watch.",
    ogTitle: "LifeMint: know your real pay",
    ogDescription: "Log shifts and tips, add your paycheck, and see what you really make per hour.",
  },
  navbar: {
    features: "Features",
    tryDemo: "Try it",
    download: "Download",
    changelog: "What’s new",
    skip: "Skip to content",
    theme: "Switch light or dark mode",
    menu: "Menu",
  },
  changelogPage: {
    title: "What’s new",
    description: "Release notes from the App Store.",
    noReleases: "No releases found.",
    releases: "Releases",
    commits: "Commits",
    viewOnAppStore: "View on the App Store",
  },
  hero: {
    title: "Know your\nreal pay.",
    description: "Tips come in at the end of the shift. Your paycheck shows up two weeks later. LifeMint puts them together and shows what you made per hour.",
    appStore: "Download on the App Store",
    tryIt: "Work out my rate",
    facts: [
      "Free to download",
      "No account",
      "iPhone, iPad and Apple Watch",
    ],
    shotAlt: "LifeMint showing pay for a period, with wages and tips",
  },
  rate: {
    title: "So what did you make per hour?",
    description: "Move the sliders to match your last pay period. The water rises with the share that came from tips.",
    hours: "Hours worked",
    hoursUnit: "h",
    paycheck: "Paycheck",
    tips: "Cash tips",
    withTips: "With tips",
    paycheckOnly: "Paycheck only",
    perHour: "/h",
    share: "{p}% of it came from tips",
    noHours: "Add your hours to see a rate",
    note: "Paycheck plus cash tips, divided by hours worked. The app uses the same sum, and does it for every pay period with Pro.",
  },
  pay: {
    title: "Every shift, every tip, every paycheck",
    description: "Log it once. LifeMint does the adding up.",
    shots: {
      tips: { title: "Log tips in seconds", desc: "Add cash tips when the shift ends. They stay separate from your paycheck, so your pay never looks wrong." },
      jobs: { title: "See what each job pays", desc: "Give every job its own hourly rate, then compare what each one really brings in." },
      week: { title: "Follow your week", desc: "Hours, income, spending and workouts, added up by week and by month." },
    },
    more: [
      { title: "Plan your shifts", desc: "Put single shifts on the calendar for free. Weekly repeating shifts and reminders come with Pro." },
      { title: "Check your paycheck", desc: "Compare what you expected with what you were paid, before tax, after tax or both." },
      { title: "Send a timesheet", desc: "Your shifts already make a timesheet. Share it, or add an overtime rule." },
      { title: "Look back on the year", desc: "One page with everything you earned this year." },
    ],
  },
  day: {
    title: "And the rest of your day",
    description: "Work is one part of it. Pick what matters to you and Home puts it first.",
    homeAlt: "The Home page in LifeMint",
    items: [
      { id: "focus", title: "Focus", desc: "Start a timer for studying or anything else. Forgot to start it? Add the session afterwards." },
      { id: "earn", title: "Earn", desc: "Clock in and watch the shift add up. Set an income goal and see how far along you are." },
      { id: "spend", title: "Spend", desc: "Log what you buy, set a budget, and see each purchase in hours of work." },
      { id: "move", title: "Move", desc: "Workouts come in from Apple Health, or log your own and keep a weekly target." },
    ],
  },
  news: {
    title: "New in 1.8.0",
    items: [
      { title: "Sharing that keeps amounts private", desc: "Shared pictures leave amounts out by default. You can also mask them or show them." },
      { title: "Guides on the real page", desc: "Each feature is taught where you use it, and Home suggests ones you haven’t tried." },
      { title: "Add a past session or shift", desc: "Pick a length and the start time stays where you set it. Notes work too." },
      { title: "Goals that repeat", desc: "Every day, every week or every month." },
      { title: "Timesheet, overtime and yearly pay", desc: "Three new pages for the money side." },
      { title: "Search your expenses", desc: "Find any purchase, and share your shifts with someone else." },
    ],
    all: "All release notes",
  },
  watch: {
    title: "On your wrist and on your Home Screen",
    description: "Start from wherever is closest.",
    watchAlt: "LifeMint on Apple Watch",
    points: [
      { title: "Apple Watch", desc: "Clock in or start a focus timer from your wrist, and check today at a glance." },
      { title: "Widgets and Live Activities", desc: "Next shift, payday and a running timer on the Home Screen, Lock Screen and Dynamic Island." },
      { title: "Siri and the Action button", desc: "Start a focus session with a shortcut, without opening the app." },
    ],
  },
  pro: {
    title: "Free to use. Pro is one purchase.",
    description: "No subscription, no account and no ads. LifeMint does not collect your data.",
    price: "{price}, once",
    freeTitle: "Free",
    free: [
      "Shifts, tips and income goals",
      "One work profile, two custom focus modes and three active goals",
      "Expenses, budgets and workouts",
      "Widgets, Apple Watch and CSV export",
    ],
    proTitle: "LifeMint Pro",
    proItems: [
      "Your real hourly rate, and a check on every paycheck",
      "As many work profiles, focus modes and goals as you like",
      "Weekly repeating shifts and shift reminders",
      "Pay forecast from your planned shifts",
      "CSV import and your own base currency",
    ],
    footnote: "App Store price ({country}). The App Store has the final price. If you had LifeMint 1.3.0 or earlier, you keep Pro.",
  },
  download: {
    title: "Start with your next shift",
    description: "Log it, add the tips, and see what the hour was worth.",
    appStore: "Download on the App Store",
    footnote: "Free on the App Store for iPhone, iPad and Apple Watch.",
  },
  footer: {
    description: "Tips, shifts and your real hourly rate, on iPhone, iPad and Apple Watch.",
    product: "Product",
    support: "Support",
    features: "Features",
    tryDemo: "Try it",
    changelog: "What’s new",
    copyright: "© 2026 LifeMint. All rights reserved.",
    privacyPolicy: "Privacy Policy",
    supportPage: "Support",
    language: "Language",
  },
};
