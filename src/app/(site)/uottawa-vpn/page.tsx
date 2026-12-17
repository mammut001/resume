import type { Metadata } from "next";
import Image from "next/image";

const path = "/uottawa-vpn";
const title = "uOttawa VPN for Mac · RPV uOttawa pour Mac";
const description =
  "Free, unofficial menu bar app to connect to the University of Ottawa VPN on a Mac, without Cisco AnyConnect. Application gratuite et non officielle pour se connecter au RPV de l’Université d’Ottawa sur Mac, sans Cisco AnyConnect.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "uOttawa VPN",
    "uOttawa VPN Mac",
    "University of Ottawa VPN",
    "RPV uOttawa",
    "VPN Université d’Ottawa",
    "AnyConnect alternative",
    "OpenConnect",
  ],
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    siteName: "uOttawa VPN",
    url: path,
    title,
    description,
    images: [{ url: "/uottawa-vpn/icon.png", width: 256, height: 256 }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/uottawa-vpn/icon.png"],
  },
};

const DOWNLOAD_URL =
  "https://github.com/mammut001/uottawa-vpn/releases/latest/download/uOttawa-VPN.zip";
const GITHUB_URL = "https://github.com/mammut001/uottawa-vpn";

type Pair = { en: React.ReactNode; fr: React.ReactNode };

const SECTIONS: { title: { en: string; fr: string }; items: Pair[]; ordered?: boolean }[] = [
  {
    title: { en: "How it works", fr: "Comment ça marche" },
    ordered: true,
    items: [
      {
        en: "Download the app, unzip it and drag it to Applications.",
        fr: "Téléchargez l’app, décompressez-la et glissez-la dans Applications.",
      },
      {
        en: "Open it and click the shield in your menu bar.",
        fr: "Ouvrez-la et cliquez sur le bouclier dans la barre des menus.",
      },
      {
        en: "Enter your uoAccess login and click Connect.",
        fr: "Entrez votre identifiant uoAccess et cliquez sur Se connecter.",
      },
      {
        en: "Approve with your Mac password, or Touch ID if you have enabled it for sudo.",
        fr: "Approuvez avec le mot de passe de votre Mac, ou avec Touch ID si vous l’avez activé pour sudo.",
      },
      {
        en: "Type the code from Microsoft Authenticator. You’re connected.",
        fr: "Tapez le code de Microsoft Authenticator. Vous êtes connecté.",
      },
    ],
  },
  {
    title: { en: "Your data", fr: "Vos données" },
    items: [
      {
        en: "Your uoAccess password is sent only to the university’s VPN server. It is saved in your Mac’s Keychain only if you ask.",
        fr: "Votre mot de passe uoAccess n’est envoyé qu’au serveur RPV de l’Université. Il n’est conservé dans le trousseau de votre Mac que si vous le demandez.",
      },
      {
        en: "After connecting, the app makes one request to api.ipify.org to show your public IP. No analytics in the app.",
        fr: "Une fois connectée, l’app fait une requête à api.ipify.org pour afficher votre IP publique. Aucune statistique dans l’app.",
      },
      {
        en: "The code is open source, so you can read exactly what it does.",
        fr: "Le code est ouvert, vous pouvez donc lire exactement ce que fait l’app.",
      },
    ],
  },
  {
    title: { en: "Good to know", fr: "Bon à savoir" },
    items: [
      {
        en: "Needs macOS 14 or later. Nothing else to install.",
        fr: "Requiert macOS 14 ou plus récent. Rien d’autre à installer.",
      },
      {
        en: "Tested with the graduate student VPN on Apple Silicon. The employee VPN and Intel Macs have not been tested.",
        fr: "Testée avec le RPV des étudiants aux cycles supérieurs sur Apple Silicon. Le RPV du personnel et les Mac Intel n’ont pas été testés.",
      },
      {
        en: "All your traffic goes through the university while you are connected.",
        fr: "Tout votre trafic passe par l’Université pendant la connexion.",
      },
    ],
  },
];

// English and French side by side at the same size; stacked on a phone.
const columns = "grid gap-x-10 gap-y-2 sm:grid-cols-2";

export default function UOttawaVpnPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[960px] px-5 py-12 font-sans text-foreground antialiased sm:py-16">
      <header className="flex flex-col items-center text-center">
        <Image
          src="/uottawa-vpn/icon.png"
          alt=""
          width={112}
          height={112}
          priority
          className="h-28 w-28"
        />
        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">uOttawa VPN</h1>
        <div className={`${columns} mt-6 w-full text-lg sm:text-xl`}>
          <p lang="en">Connect to the University of Ottawa VPN from your Mac’s menu bar. No Cisco AnyConnect needed.</p>
          <p lang="fr">Connectez-vous au RPV de l’Université d’Ottawa depuis la barre des menus de votre Mac. Sans Cisco AnyConnect.</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={DOWNLOAD_URL}
            className="rounded-full bg-[#8f001a] px-6 py-3 text-base font-medium text-white transition-opacity hover:opacity-90"
          >
            Download for Mac · Télécharger pour Mac
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-6 py-3 text-base font-medium transition-colors hover:bg-muted"
          >
            GitHub
          </a>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Free and open source · Gratuite et open source · macOS 14+
        </p>
      </header>

      <video
        className="mt-10 aspect-video w-full rounded-2xl border border-border/60 bg-[#3a020d]"
        src="/uottawa-vpn/demo.mp4"
        autoPlay
        muted
        loop
        playsInline
        controls
        aria-label="How to connect · Comment se connecter"
      />

      {SECTIONS.map((section) => {
        const List = section.ordered ? "ol" : "ul";
        return (
          <section key={section.title.en} className="mt-14">
            <div className={`${columns} border-b border-border/60 pb-3 text-xl font-semibold sm:text-2xl`}>
              <h2 lang="en">{section.title.en}</h2>
              <h2 lang="fr">{section.title.fr}</h2>
            </div>
            <List className="divide-y divide-border/40">
              {section.items.map((item, index) => (
                <li key={index} className={`${columns} py-4 text-base`}>
                  <p lang="en">
                    {section.ordered ? <span className="mr-2 font-semibold text-muted-foreground">{index + 1}.</span> : null}
                    {item.en}
                  </p>
                  <p lang="fr">
                    {section.ordered ? <span className="mr-2 font-semibold text-muted-foreground">{index + 1}.</span> : null}
                    {item.fr}
                  </p>
                </li>
              ))}
            </List>
          </section>
        );
      })}

      <footer className={`${columns} mt-16 border-t border-border/60 pt-6 text-sm text-muted-foreground`}>
        <p lang="en">
          An unofficial student project. Not made by, affiliated with or endorsed by the University of Ottawa. The uOttawa
          name and the Tabaret Hall mark belong to the University of Ottawa.
        </p>
        <p lang="fr">
          Un projet étudiant non officiel, qui n’est ni réalisé, ni affilié, ni approuvé par l’Université d’Ottawa. Le nom
          uOttawa et le symbole du pavillon Tabaret appartiennent à l’Université d’Ottawa.
        </p>
      </footer>
    </main>
  );
}
