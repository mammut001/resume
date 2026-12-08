export type TranslationKeys = {
  nav: {
    home: string;
    about: string;
    features: string;
    architecture: string;
    changelog: string;
  };
  header: {
    download: string;
    github: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
    downloadCli: string;
    platforms: string;
    brewLabel: string;
    version: string;
  };
  home: {
    whyTitle: string;
    whySubtitle: string;
    ctaTitle: string;
    ctaBody: string;
  };
  featuresCta: {
    title: string;
    body: string;
  };
  a11y: {
    skip: string;
  };
  about: {
    title: string;
    description: string;
    features: {
      title: string;
      ai: {
        title: string;
        description: string;
      };
      privacy: {
        title: string;
        description: string;
      };
      fast: {
        title: string;
        description: string;
      };
    };
    thanks: {
      title: string;
      lobsterai: {
        description: string;
      };
      sponsor: {
        badge: string;
      };
      minimax: {
        description: string;
      };
      github: string;
      visitWebsite: string;
    };
  };
  features: {
    title: string;
    subtitle: string;
    list: Array<{
      title: string;
      description: string;
    }>;
  };
  architecture: {
    title: string;
    subtitle: string;
    intro: string;
    layers: Array<{
      title: string;
      description: string;
    }>;
    flow: {
      title: string;
      description: string;
      steps: Array<{
        title: string;
        description: string;
      }>;
    };
    security: {
      title: string;
      description: string;
      items: string[];
    };
    openSource: {
      title: string;
      description: string;
    };
  };
  changelog: {
    title: string;
    subtitle: string;
    loading: string;
    error: string;
    viewOnGithub: string;
    errorTitle: string;
    errorGeneric: string;
    errorTimeout: string;
    errorNetwork: string;
    errorRateLimited: string;
    empty: string;
    retry: string;
    refreshing: string;
    cacheHint: string;
  };
  footer: {
    copyright: string;
    builtWith: string;
  };
  notFound: {
    title: string;
    description: string;
    goHome: string;
    seeFeatures: string;
    readChangelog: string;
    openGithub: string;
  };
};

export type Language = "en" | "fr" | "zh" | "ko" | "vi";

export const translations: Record<Language, TranslationKeys> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      features: "Features",
      architecture: "Architecture",
      changelog: "Changelog",
    },
    header: {
      download: "Get the CLI",
      github: "GitHub",
    },
    hero: {
      title: "PipiShrimp",
      subtitle: "A local-first agent core, with a terminal and a desktop client",
      description: "pipishrimp is a Rust agent runtime. The terminal UI and the Tauri desktop app are both clients of the same core. Projects, tools, and chat history stay on your machine.",
      downloadCli: "Download the CLI",
      platforms: "macOS and Linux",
      brewLabel: "Install with Homebrew",
      version: "CLI",
    },
    home: {
      whyTitle: "Why PipiShrimp",
      whySubtitle: "The agent loop lives in one binary. The terminal and the desktop app are clients of it.",
      ctaTitle: "Install the CLI",
      ctaBody: "Homebrew on macOS and Linux, or a release archive. The desktop app talks to the same core.",
    },
    about: {
      title: "About",
      description: "PipiShrimp keeps the agent runtime in one Rust core. The terminal UI and the desktop app are clients of that core, so tools, permissions, and session history do not depend on which window is open.",
      features: {
        title: "Key Features",
        ai: {
          title: "Several model providers",
          description: "Anthropic, Gemini, MiniMax, and OpenAI-compatible endpoints, with streaming responses and tool calls.",
        },
        privacy: {
          title: "Local tools, local history",
          description: "Shell, files, and search run on this machine. Sessions live in SQLite. API keys stay in the OS keychain.",
        },
        fast: {
          title: "One binary",
          description: "The pipishrimp CLI is a single Rust binary: an interactive terminal, pipishrimp run for one task, and pipishrimp serve for other front ends.",
        },
      },
      thanks: {
        title: "Thanks & Acknowledgments",
        lobsterai: {
          description: "LobsterAI PageAgent by Alibaba provides the inspiration and architecture reference for our agent system.",
        },
        sponsor: {
          badge: "Sponsor",
        },
        minimax: {
          description: "MiniMax generously sponsors this project with API credits and technical support for AI capabilities.",
        },
        github: "View on GitHub",
        visitWebsite: "Visit Website",
      },
    },
    features: {
      title: "Features",
      subtitle: "What the core can do, from either client.",
      list: [
        {
          title: "One core, two clients",
          description: "The pipishrimp CLI and the Tauri desktop app both speak the core protocol. The desktop app starts pipishrimp serve and renders the session. It does not own the agent loop.",
        },
        {
          title: "Several model providers",
          description: "Anthropic, Gemini, MiniMax, and OpenAI-compatible APIs. Adapters handle streaming, tool calls, and cancellation.",
        },
        {
          title: "Local tools",
          description: "Shell, file read and write, and search run on your machine. Output streams back into the session.",
        },
        {
          title: "Browser tools",
          description: "When a desktop client is connected, the agent can drive a browser over the Chrome DevTools Protocol: snapshots, screenshots, and page actions.",
        },
        {
          title: "Orchestrator",
          description: "A main thread can hand reading and coding to worker agents, with separate tools, a write lock, and a cost report.",
        },
        {
          title: "Workflows",
          description: "Multi-step workflows with sequential, parallel, and conditional routes. The workflow editor stays in the desktop client.",
        },
        {
          title: "Research loop",
          description: "pipishrimp research tries one change after another in git worktrees until the metric stops improving.",
        },
        {
          title: "Context compression",
          description: "Microcompact, session memory, and a full summary keep long sessions inside the model's context window.",
        },
        {
          title: "Plugins and MCP",
          description: "Install plugins, and connect Model Context Protocol servers, from the same core the CLI and the desktop share.",
        },
        {
          title: "Project memory",
          description: "Conversations are stored in SQLite. A project can also keep longer-lived notes in .pipi-shrimp/core.md.",
        },
        {
          title: "Destructive calls ask every time",
          description: "There is no sandbox. Ordinary tool calls follow the permission mode, which is allow-all by default. rm, git reset --hard, force-push, and similar calls still ask every time, and are refused when nobody can answer.",
        },
      ],
    },
    featuresCta: {
      title: "Install pipishrimp",
      body: "brew tap mammut001/tap, then brew install pipishrimp. Release archives are on GitHub for macOS and Linux.",
    },
    architecture: {
      title: "Architecture",
      subtitle: "How PipiShrimp is put together",
      intro:
        "PipiShrimp is a Rust agent core with two clients: the pipishrimp terminal, and a Tauri desktop app. The core owns the session, the tools, and the permissions. The clients own the screen.",
      layers: [
        {
          title: "pipishrimp CLI",
          description: "A single Rust binary. Interactive terminal, pipishrimp run for one headless task, pipishrimp research, pipishrimp doctor, and pipishrimp serve for other front ends.",
        },
        {
          title: "Rust core",
          description: "The session runtime, tool dispatch, permissions, and provider streaming live in Rust crates: engine, core, protocol, and runtime. Those crates do not depend on Tauri.",
        },
        {
          title: "Core protocol",
          description: "Clients speak JSON-RPC over newline-delimited JSON. The desktop app and the terminal send input and render events. They do not run the agent loop.",
        },
        {
          title: "Desktop client",
          description: "The Tauri app is a React interface on top of pipishrimp serve. It can provide capabilities the CLI does not have on its own, including the browser.",
        },
        {
          title: "Model providers",
          description: "A provider adapter streams tokens and tool calls from Anthropic, Gemini, MiniMax, or an OpenAI-compatible endpoint. The rest of the core does not special-case the vendor.",
        },
        {
          title: "Local persistence",
          description: "SQLite is shared by the CLI and the desktop app. API keys go in the OS keychain, or in a 0600 file when the machine has no secret service.",
        },
      ],
      flow: {
        title: "What happens when you send a message",
        description:
          "A turn goes through six steps. Each one lives in the core, so the terminal and the desktop app see the same session.",
        steps: [
        {
          title: "1. Capture",
          description: "The client sends the message over the protocol. The core appends it to the session and writes it to SQLite.",
        },
        {
          title: "2. Context assembly",
          description: "Earlier turns are compressed in three layers so a long session still fits the model's context window.",
        },
        {
          title: "3. Model call",
          description: "The provider adapter streams tokens back. Tool calls are emitted as soon as the model requests them.",
        },
        {
          title: "4. Tool dispatch",
          description: "The core runs the tool. Ordinary calls follow the permission mode, allow-all by default. Destructive calls ask every time, and are refused in headless runs and in workers that have no one to ask.",
        },
        {
          title: "5. Result streaming",
          description: "Tool output streams back over the same protocol to the terminal or the desktop UI.",
        },
        {
          title: "6. Persistence",
          description: "The finished turn is committed to SQLite on this machine. The next message continues the same session.",
        },
        ],
      },
      security: {
        title: "Security model",
        description:
          "PipiShrimp does not send your project or your chat to a server we run. Model calls go to the provider you configured. Everything else stays local unless a tool you approved reaches the network, such as a browser action.",
        items: [
        "Sessions and tool logs are stored in local SQLite. There is no product telemetry.",
        "The default permission mode runs ordinary tool calls without asking. Use it in a project you trust.",
        "Destructive commands are confirmed on every call, in every mode. Headless runs and unattended workers refuse them.",
        "A bound project folder keeps file tools inside that folder.",
        "API keys live in the OS keychain, not in the database. Without a secret service they fall back to a 0600 file, or you can pass the provider's environment variable and store nothing.",
        ],
      },
      openSource: {
        title: "Built in the open",
        description:
          "PipiShrimp is open source. The architecture on this page matches the crates that ship. If it does not, that is a bug.",
      },
    },
    changelog: {
      title: "Changelog",
      subtitle: "Latest updates and improvements",
      loading: "Loading commits...",
      error: "Failed to load commits",
      viewOnGithub: "View on GitHub",
      errorTitle: "Couldn't load the changelog",
      errorGeneric: "Something went wrong while fetching the latest commits. Please try again, or view them directly on GitHub.",
      errorTimeout: "The request to GitHub timed out. Please try again in a moment.",
      errorNetwork: "We couldn't reach GitHub. Check your connection and try again.",
      errorRateLimited: "GitHub temporarily rate-limited our requests. Please try again in a few minutes, or browse the commits directly on GitHub.",
      empty: "No commits to show yet.",
      retry: "Try again",
      refreshing: "Refreshing...",
      cacheHint: "This list refreshes roughly every {seconds} minutes.",
    },
    footer: {
      copyright: "All rights reserved.",
      builtWith: "Built with",
    },
    a11y: {
      skip: "Skip to main content",
    },
    notFound: {
      title: "Page not found",
      description:
        "The page you are looking for does not exist or has been moved. Pick one of the pages below to get back on track.",
      goHome: "Go home",
      seeFeatures: "See features",
      readChangelog: "Read changelog",
      openGithub: "Open GitHub",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      features: "Fonctionnalités",
      architecture: "Architecture",
      changelog: "Journal des modifications",
    },
    header: {
      download: "Installer le CLI",
      github: "GitHub",
    },
    hero: {
      title: "PipiShrimp",
      subtitle: "Un cœur d'agent local, avec un terminal et un client de bureau",
      description: "pipishrimp est un runtime d'agent en Rust. Le terminal et l'application de bureau Tauri sont deux clients du même cœur. Projets, outils et historique restent sur votre machine.",
      downloadCli: "Télécharger le CLI",
      platforms: "macOS et Linux",
      brewLabel: "Installer avec Homebrew",
      version: "CLI",
    },
    home: {
      whyTitle: "Pourquoi PipiShrimp",
      whySubtitle: "La boucle de l'agent vit dans un seul binaire. Le terminal et l'application de bureau en sont des clients.",
      ctaTitle: "Installer le CLI",
      ctaBody: "Homebrew sur macOS et Linux, ou une archive de release. L'application de bureau parle au même cœur.",
    },
    about: {
      title: "À propos",
      description: "PipiShrimp garde le runtime de l'agent dans un seul cœur Rust. Le terminal et l'application de bureau en sont des clients, donc les outils, les permissions et l'historique ne dépendent pas de la fenêtre ouverte.",
      features: {
        title: "Fonctionnalités clés",
        ai: {
          title: "Plusieurs fournisseurs de modèles",
          description: "Anthropic, Gemini, MiniMax et les endpoints compatibles OpenAI, avec des réponses en streaming et des appels d'outils.",
        },
        privacy: {
          title: "Outils locaux, historique local",
          description: "Le shell, les fichiers et la recherche tournent sur cette machine. Les sessions vivent dans SQLite. Les clés API restent dans le trousseau.",
        },
        fast: {
          title: "Un seul binaire",
          description: "Le CLI pipishrimp est un seul binaire Rust : un terminal interactif, pipishrimp run pour une tâche, et pipishrimp serve pour les autres interfaces.",
        },
      },
      thanks: {
        title: "Remerciements",
        lobsterai: {
          description: "LobsterAI PageAgent d'Alibaba fournit l'inspiration et la référence architecturale pour notre système d'agent.",
        },
        sponsor: {
          badge: "Sponsor",
        },
        minimax: {
          description: "MiniMax sponsorise généreusement ce projet avec des crédits API et un support technique pour les capacités IA.",
        },
        github: "Voir sur GitHub",
        visitWebsite: "Visiter le site",
      },
    },
    features: {
      title: "Fonctionnalités",
      subtitle: "Ce que le cœur sait faire, depuis l'un ou l'autre client.",
      list: [
        {
          title: "Un cœur, deux clients",
          description: "Le CLI pipishrimp et l'application Tauri parlent le même protocole. L'application lance pipishrimp serve et affiche la session. Elle ne possède pas la boucle de l'agent.",
        },
        {
          title: "Plusieurs fournisseurs",
          description: "Anthropic, Gemini, MiniMax et les API compatibles OpenAI. Les adaptateurs gèrent le streaming, les outils et l'annulation.",
        },
        {
          title: "Outils locaux",
          description: "Le shell, la lecture et l'écriture de fichiers, et la recherche tournent sur votre machine. La sortie revient dans la session.",
        },
        {
          title: "Outils navigateur",
          description: "Quand un client de bureau est connecté, l'agent peut piloter un navigateur via le Chrome DevTools Protocol : instantanés, captures et actions sur la page.",
        },
        {
          title: "Orchestrateur",
          description: "Le fil principal peut confier la lecture et le code à des agents workers, avec des outils séparés, un verrou d'écriture et un rapport de coût.",
        },
        {
          title: "Workflows",
          description: "Des workflows en plusieurs étapes, en séquence, en parallèle ou avec des branches. L'éditeur reste dans le client de bureau.",
        },
        {
          title: "Boucle de recherche",
          description: "pipishrimp research essaie un changement après l'autre dans des git worktrees, jusqu'à ce que la métrique cesse de progresser.",
        },
        {
          title: "Compression du contexte",
          description: "Microcompact, mémoire de session et résumé complet gardent les longues sessions dans la fenêtre du modèle.",
        },
        {
          title: "Plugins et MCP",
          description: "Installez des plugins et connectez des serveurs Model Context Protocol, depuis le cœur partagé par le CLI et le bureau.",
        },
        {
          title: "Mémoire de projet",
          description: "Les conversations sont dans SQLite. Un projet peut aussi garder des notes plus durables dans .pipi-shrimp/core.md.",
        },
        {
          title: "Les appels destructifs demandent à chaque fois",
          description: "Il n'y a pas de sandbox. Les appels ordinaires suivent le mode de permission, allow-all par défaut. rm, git reset --hard, un force-push et les appels semblables demandent une confirmation à chaque fois, et sont refusés quand personne ne peut répondre.",
        },
      ],
    },
    featuresCta: {
      title: "Installer pipishrimp",
      body: "brew tap mammut001/tap, puis brew install pipishrimp. Les archives de release sont sur GitHub pour macOS et Linux.",
    },
    architecture: {
      title: "Architecture",
      subtitle: "Comment PipiShrimp est assemblé",
      intro:
        "PipiShrimp est un cœur d'agent en Rust avec deux clients : le terminal pipishrimp, et une application de bureau Tauri. Le cœur possède la session, les outils et les permissions. Les clients possèdent l'écran.",
      layers: [
        {
          title: "CLI pipishrimp",
          description: "Un seul binaire Rust. Terminal interactif, pipishrimp run pour une tâche headless, pipishrimp research, pipishrimp doctor, et pipishrimp serve pour les autres interfaces.",
        },
        {
          title: "Cœur Rust",
          description: "Le runtime de session, l'envoi des outils, les permissions et le streaming des fournisseurs vivent dans des crates Rust : engine, core, protocol et runtime. Ces crates ne dépendent pas de Tauri.",
        },
        {
          title: "Protocole",
          description: "Les clients parlent JSON-RPC en JSON délimité par des sauts de ligne. Le bureau et le terminal envoient l'entrée et affichent les événements. Ils ne font pas tourner la boucle de l'agent.",
        },
        {
          title: "Client de bureau",
          description: "L'application Tauri est une interface React au-dessus de pipishrimp serve. Elle peut fournir ce que le CLI n'a pas seul, dont le navigateur.",
        },
        {
          title: "Fournisseurs",
          description: "Un adaptateur streame les tokens et les appels d'outils depuis Anthropic, Gemini, MiniMax ou un endpoint compatible OpenAI. Le reste du cœur ne spécialise pas le fournisseur.",
        },
        {
          title: "Persistance locale",
          description: "SQLite est partagé par le CLI et le bureau. Les clés API vont dans le trousseau, ou dans un fichier 0600 s'il n'y a pas de service de secrets.",
        },
      ],
      flow: {
        title: "Ce qui se passe quand vous envoyez un message",
        description:
          "Un tour passe par six étapes. Chacune vit dans le cœur, donc le terminal et le bureau voient la même session.",
        steps: [
        {
          title: "1. Capture",
          description: "Le client envoie le message par le protocole. Le cœur l'ajoute à la session et l'écrit dans SQLite.",
        },
        {
          title: "2. Assemblage du contexte",
          description: "Les tours précédents sont compressés en trois couches pour qu'une longue session tienne dans la fenêtre du modèle.",
        },
        {
          title: "3. Appel au modèle",
          description: "L'adaptateur streame les tokens. Les appels d'outils partent dès que le modèle les demande.",
        },
        {
          title: "4. Dispatch des outils",
          description: "Le cœur exécute l'outil. Les appels ordinaires suivent le mode de permission, allow-all par défaut. Les appels destructifs demandent à chaque fois, et sont refusés en headless et chez les workers sans personne à interroger.",
        },
        {
          title: "5. Streaming des résultats",
          description: "La sortie de l'outil revient par le même protocole, vers le terminal ou l'interface de bureau.",
        },
        {
          title: "6. Persistance",
          description: "Le tour terminé est commis dans SQLite sur cette machine. Le message suivant continue la même session.",
        },
        ],
      },
      security: {
        title: "Modèle de sécurité",
        description:
          "PipiShrimp n'envoie ni votre projet ni votre conversation à un serveur que nous exploitons. Les appels au modèle vont chez le fournisseur que vous avez configuré. Le reste reste local, sauf si un outil que vous avez approuvé atteint le réseau, par exemple une action navigateur.",
        items: [
        "Les sessions et les journaux d'outils sont dans un SQLite local. Pas de télémétrie produit.",
        "Le mode par défaut exécute les appels ordinaires sans demander. Utilisez-le dans un projet auquel vous faites confiance.",
        "Les commandes destructives sont confirmées à chaque appel, dans tous les modes. Les runs headless et les workers sans surveillance les refusent.",
        "Un dossier de projet lié garde les outils fichiers à l'intérieur de ce dossier.",
        "Les clés API vivent dans le trousseau, pas dans la base. Sans service de secrets, repli vers un fichier 0600, ou la variable d'environnement du fournisseur pour ne rien stocker.",
        ],
      },
      openSource: {
        title: "Construit en ouvert",
        description:
          "PipiShrimp est open source. L'architecture de cette page est celle des crates livrées. Un écart est un bug.",
      },
    },
    changelog: {
      title: "Journal des modifications",
      subtitle: "Dernières mises à jour et améliorations",
      loading: "Chargement des commits...",
      error: "Échec du chargement des commits",
      viewOnGithub: "Voir sur GitHub",
      errorTitle: "Impossible de charger le journal",
      errorGeneric: "Une erreur s'est produite lors de la récupération des commits. Veuillez réessayer ou les consulter directement sur GitHub.",
      errorTimeout: "La requête vers GitHub a expiré. Veuillez réessayer dans un instant.",
      errorNetwork: "Impossible de joindre GitHub. Vérifiez votre connexion et réessayez.",
      errorRateLimited: "GitHub a temporairement limité nos requêtes. Réessayez dans quelques minutes ou consultez les commits directement sur GitHub.",
      empty: "Aucun commit à afficher pour le moment.",
      retry: "Réessayer",
      refreshing: "Actualisation...",
      cacheHint: "Cette liste est actualisée environ toutes les {seconds} minutes.",
    },
    footer: {
      copyright: "Tous droits réservés.",
      builtWith: "Construit avec",
    },
    a11y: {
      skip: "Aller au contenu",
    },
    notFound: {
      title: "Page introuvable",
      description:
        "La page que vous cherchez n'existe pas ou a été déplacée. Choisissez une page ci-dessous pour continuer.",
      goHome: "Retour à l'accueil",
      seeFeatures: "Voir les fonctionnalités",
      readChangelog: "Lire le journal des modifications",
      openGithub: "Ouvrir GitHub",
    },
  },
  zh: {
    nav: {
      home: "首页",
      about: "关于",
      features: "功能",
      architecture: "架构",
      changelog: "更新日志",
    },
    header: {
      download: "下载 CLI",
      github: "GitHub",
    },
    hero: {
      title: "PipiShrimp",
      subtitle: "本地优先的 Agent 核心，带终端和桌面客户端",
      description: "pipishrimp 是用 Rust 写的 Agent 运行时。终端界面和 Tauri 桌面应用都是同一个核心的客户端。项目、工具和对话记录都留在你自己的机器上。",
      downloadCli: "下载 CLI",
      platforms: "macOS 与 Linux",
      brewLabel: "用 Homebrew 安装",
      version: "CLI",
    },
    home: {
      whyTitle: "为什么是 PipiShrimp",
      whySubtitle: "Agent 循环在一个二进制里。终端和桌面应用都是它的客户端。",
      ctaTitle: "安装 CLI",
      ctaBody: "macOS 和 Linux 可以用 Homebrew，也可以下载发行包。桌面应用连的是同一个核心。",
    },
    about: {
      title: "关于",
      description: "PipiShrimp 把 Agent 运行时放在一个 Rust 核心里。终端界面和桌面应用都是这个核心的客户端，所以工具、权限和会话历史不取决于你开着哪个窗口。",
      features: {
        title: "核心功能",
        ai: {
          title: "多个模型供应商",
          description: "Anthropic、Gemini、MiniMax，以及 OpenAI 兼容接口，支持流式响应和工具调用。",
        },
        privacy: {
          title: "本地工具，本地历史",
          description: "Shell、文件和搜索都在这台机器上运行。会话存在 SQLite 里。API 密钥留在系统钥匙串。",
        },
        fast: {
          title: "一个二进制",
          description: "pipishrimp CLI 是一个 Rust 二进制：交互式终端、跑一次任务的 pipishrimp run，以及给其他前端用的 pipishrimp serve。",
        },
      },
      thanks: {
        title: "感谢与致谢",
        lobsterai: {
          description: "阿里巴巴的 LobsterAI PageAgent 为我们的 Agent 系统提供了架构参考和灵感启发。",
        },
        sponsor: {
          badge: "赞助商",
        },
        minimax: {
          description: "MiniMax 慷慨地为该项目提供 API 额度和技术支持，助力 AI 能力的实现。",
        },
        github: "在 GitHub 上查看",
        visitWebsite: "访问官网",
      },
    },
    features: {
      title: "功能",
      subtitle: "同一个核心能做的事，两个客户端都能用。",
      list: [
        {
          title: "一个核心，两个客户端",
          description: "pipishrimp CLI 和 Tauri 桌面应用都说同一套核心协议。桌面应用拉起 pipishrimp serve 来显示会话，它不拥有 Agent 循环。",
        },
        {
          title: "多个模型供应商",
          description: "Anthropic、Gemini、MiniMax，以及 OpenAI 兼容接口。适配器负责流式输出、工具调用和取消。",
        },
        {
          title: "本地工具",
          description: "Shell、文件读写和搜索都在你的机器上跑，输出流回当前会话。",
        },
        {
          title: "浏览器工具",
          description: "连着桌面客户端时，Agent 可以通过 Chrome DevTools Protocol 操作浏览器：快照、截图和页面动作。",
        },
        {
          title: "编排器",
          description: "主线程可以把阅读和写代码交给 worker。各自有自己的工具、写锁，以及一份费用报告。",
        },
        {
          title: "工作流",
          description: "多步骤工作流，支持顺序、并行和条件分支。工作流编辑器在桌面客户端里。",
        },
        {
          title: "研究循环",
          description: "pipishrimp research 在 git worktree 里一次改一处，直到指标不再变好。",
        },
        {
          title: "上下文压缩",
          description: "Microcompact、会话记忆和完整摘要，让长会话留在模型的上下文窗口里。",
        },
        {
          title: "插件和 MCP",
          description: "安装插件，连接 Model Context Protocol 服务器。CLI 和桌面用的是同一个核心。",
        },
        {
          title: "项目记忆",
          description: "对话存在 SQLite 里。项目还可以把更长期的笔记放在 .pipi-shrimp/core.md。",
        },
        {
          title: "破坏性调用每次都要确认",
          description: "没有沙箱。普通工具调用按权限模式走，默认是全部允许。rm、git reset --hard、强制推送这类调用每次都要确认；没有人可以回答时直接拒绝。",
        },
      ],
    },
    featuresCta: {
      title: "安装 pipishrimp",
      body: "先 brew tap mammut001/tap，再 brew install pipishrimp。macOS 和 Linux 的发行包在 GitHub 上。",
    },
    architecture: {
      title: "架构",
      subtitle: "PipiShrimp 是怎么拼起来的",
      intro:
        "PipiShrimp 是一个 Rust Agent 核心，有两个客户端：pipishrimp 终端，和 Tauri 桌面应用。核心拥有会话、工具和权限。客户端拥有屏幕。",
      layers: [
        {
          title: "pipishrimp CLI",
          description: "一个 Rust 二进制。交互式终端、一次性任务用的 pipishrimp run、pipishrimp research、pipishrimp doctor，以及给其他前端用的 pipishrimp serve。",
        },
        {
          title: "Rust 核心",
          description: "会话运行时、工具派发、权限和供应商流式输出都在 Rust crate 里：engine、core、protocol、runtime。这些 crate 不依赖 Tauri。",
        },
        {
          title: "核心协议",
          description: "客户端用换行分隔的 JSON 说 JSON-RPC。桌面应用和终端负责输入和渲染事件。它们不跑 Agent 循环。",
        },
        {
          title: "桌面客户端",
          description: "Tauri 应用是 pipishrimp serve 上面的一层 React 界面。它可以提供 CLI 自己没有的能力，包括浏览器。",
        },
        {
          title: "模型供应商",
          description: "适配器从 Anthropic、Gemini、MiniMax 或 OpenAI 兼容接口流式接收 token 和工具调用。核心的其余部分不区分供应商。",
        },
        {
          title: "本地持久化",
          description: "CLI 和桌面应用共用 SQLite。API 密钥放在系统钥匙串里；机器没有 secret service 时，落到权限为 0600 的文件。",
        },
      ],
      flow: {
        title: "你发出一条消息时发生了什么",
        description:
          "一个回合走六步。每一步都在核心里，所以终端和桌面看到的是同一个会话。",
        steps: [
        {
          title: "1. 捕获",
          description: "客户端通过协议把消息送进来。核心把它追加到会话，并写入 SQLite。",
        },
        {
          title: "2. 上下文组装",
          description: "更早的回合按三层压缩，让长会话仍然放得进模型的上下文窗口。",
        },
        {
          title: "3. 模型调用",
          description: "供应商适配器把 token 流回来。模型一请求工具，调用就发出去。",
        },
        {
          title: "4. 工具派发",
          description: "核心执行工具。普通调用按权限模式走，默认全部允许。破坏性调用每次都要问；无人值守的 headless 运行和 worker 会直接拒绝。",
        },
        {
          title: "5. 结果流回",
          description: "工具输出沿同一条协议流回终端或桌面界面。",
        },
        {
          title: "6. 持久化",
          description: "结束的回合提交到这台机器上的 SQLite。下一条消息继续同一个会话。",
        },
        ],
      },
      security: {
        title: "安全模型",
        description:
          "PipiShrimp 不会把你的项目或对话发到我们自己的服务器。模型调用发往你配置的供应商。其余都留在本地，除非一个你批准的工具自己去访问网络，比如浏览器动作。",
        items: [
        "会话和工具日志存在本地 SQLite。没有产品遥测。",
        "默认权限模式不询问就执行普通工具调用。请在你信任的项目里使用。",
        "破坏性命令在任何模式下每次都要确认。无人值守的运行和 worker 会拒绝它们。",
        "绑定了项目文件夹之后，文件工具只能碰这个文件夹。",
        "API 密钥在系统钥匙串里，不在数据库里。没有 secret service 时落到 0600 文件，也可以只设置供应商的环境变量，什么都不存。",
        ],
      },
      openSource: {
        title: "公开开发",
        description:
          "PipiShrimp 是开源的。这一页写的架构就是发出去的 crate。对不上就是 bug。",
      },
    },
    changelog: {
      title: "更新日志",
      subtitle: "最新更新和改进",
      loading: "加载提交中...",
      error: "加载提交失败",
      viewOnGithub: "在 GitHub 上查看",
      errorTitle: "无法加载更新日志",
      errorGeneric: "获取最新提交时出现问题。请重试，或直接在 GitHub 上查看。",
      errorTimeout: "请求 GitHub 超时。请稍后重试。",
      errorNetwork: "无法连接到 GitHub。请检查网络后重试。",
      errorRateLimited: "GitHub 暂时限制了我们的请求。请几分钟后重试，或直接在 GitHub 上查看。",
      empty: "暂无提交可显示。",
      retry: "重试",
      refreshing: "刷新中...",
      cacheHint: "此列表大约每 {seconds} 分钟刷新一次。",
    },
    footer: {
      copyright: "版权所有。",
      builtWith: "由",
    },
    a11y: {
      skip: "跳到主要内容",
    },
    notFound: {
      title: "页面未找到",
      description:
        "您访问的页面不存在或已被移动。请选择下方任一页面继续浏览。",
      goHome: "返回首页",
      seeFeatures: "查看功能",
      readChangelog: "阅读更新日志",
      openGithub: "打开 GitHub",
    },
  },
  ko: {
    nav: {
      home: "홈",
      about: "정보",
      features: "기능",
      architecture: "아키텍처",
      changelog: "변경 로그",
    },
    header: {
      download: "CLI 받기",
      github: "GitHub",
    },
    hero: {
      title: "PipiShrimp",
      subtitle: "로컬 우선 에이전트 코어, 터미널과 데스크톱 클라이언트",
      description: "pipishrimp는 Rust로 만든 에이전트 런타임입니다. 터미널 UI와 Tauri 데스크톱 앱은 같은 코어의 클라이언트입니다. 프로젝트, 도구, 대화 기록은 이 기기에 남습니다.",
      downloadCli: "CLI 받기",
      platforms: "macOS와 Linux",
      brewLabel: "Homebrew로 설치",
      version: "CLI",
    },
    home: {
      whyTitle: "왜 PipiShrimp인가",
      whySubtitle: "에이전트 루프는 바이너리 하나에 있습니다. 터미널과 데스크톱 앱은 그 클라이언트입니다.",
      ctaTitle: "CLI 설치",
      ctaBody: "macOS와 Linux는 Homebrew로, 또는 릴리스 아카이브로 설치합니다. 데스크톱 앱은 같은 코어에 연결됩니다.",
    },
    about: {
      title: "정보",
      description: "PipiShrimp는 에이전트 런타임을 Rust 코어 하나에 둡니다. 터미널 UI와 데스크톱 앱은 그 클라이언트이므로, 도구와 권한과 세션 기록은 어떤 창을 열어 두었는지에 좌우되지 않습니다.",
      features: {
        title: "주요 기능",
        ai: {
          title: "여러 모델 제공자",
          description: "Anthropic, Gemini, MiniMax, 그리고 OpenAI 호환 엔드포인트. 스트리밍 응답과 도구 호출을 지원합니다.",
        },
        privacy: {
          title: "로컬 도구, 로컬 기록",
          description: "셸, 파일, 검색은 이 기기에서 실행됩니다. 세션은 SQLite에 있습니다. API 키는 OS 키체인에 남습니다.",
        },
        fast: {
          title: "바이너리 하나",
          description: "pipishrimp CLI는 Rust 바이너리 하나입니다. 대화형 터미널, 한 번 실행하는 pipishrimp run, 다른 프런트엔드를 위한 pipishrimp serve.",
        },
      },
      thanks: {
        title: "감사 및 표창",
        lobsterai: {
          description: "Alibaba의 LobsterAI PageAgent는 에이전트 시스템에 대한 영감과 아키텍처 레퍼런스를 제공합니다.",
        },
        sponsor: {
          badge: "스폰서",
        },
        minimax: {
          description: "MiniMax는 이 프로젝트에 AI 기능을 위한 API 크레딧과 기술 지원을 아낌없이 후원합니다.",
        },
        github: "GitHub에서 보기",
        visitWebsite: "웹사이트 방문",
      },
    },
    features: {
      title: "기능",
      subtitle: "같은 코어가 하는 일. 어느 클라이언트에서나.",
      list: [
        {
          title: "코어 하나, 클라이언트 둘",
          description: "pipishrimp CLI와 Tauri 데스크톱 앱은 같은 코어 프로토콜을 씁니다. 데스크톱 앱은 pipishrimp serve를 띄워 세션을 그릴 뿐, 에이전트 루프를 소유하지 않습니다.",
        },
        {
          title: "여러 모델 제공자",
          description: "Anthropic, Gemini, MiniMax, 그리고 OpenAI 호환 API. 어댑터가 스트리밍, 도구 호출, 취소를 처리합니다.",
        },
        {
          title: "로컬 도구",
          description: "셸, 파일 읽기/쓰기, 검색은 이 기기에서 실행되고, 출력은 세션으로 돌아옵니다.",
        },
        {
          title: "브라우저 도구",
          description: "데스크톱 클라이언트가 연결되어 있으면 Chrome DevTools Protocol로 브라우저를 다룰 수 있습니다. 스냅샷, 스크린샷, 페이지 동작.",
        },
        {
          title: "오케스트레이터",
          description: "메인 스레드가 읽기와 코딩을 워커 에이전트에 맡길 수 있습니다. 도구 집합, 쓰기 잠금, 비용 보고가 따로 있습니다.",
        },
        {
          title: "워크플로",
          description: "순차, 병렬, 조건 분기가 있는 여러 단계 워크플로. 편집기는 데스크톱 클라이언트에 있습니다.",
        },
        {
          title: "리서치 루프",
          description: "pipishrimp research는 지표가 더 오르지 않을 때까지 git worktree에서 변경을 하나씩 시도합니다.",
        },
        {
          title: "컨텍스트 압축",
          description: "Microcompact, 세션 메모리, 전체 요약이 긴 세션을 모델의 컨텍스트 창 안에 유지합니다.",
        },
        {
          title: "플러그인과 MCP",
          description: "플러그인을 설치하고 Model Context Protocol 서버에 연결합니다. CLI와 데스크톱이 같은 코어를 씁니다.",
        },
        {
          title: "프로젝트 메모리",
          description: "대화는 SQLite에 저장됩니다. 프로젝트는 .pipi-shrimp/core.md에 더 오래 가는 노트를 둘 수 있습니다.",
        },
        {
          title: "파괴적 호출은 매번 확인",
          description: "샌드박스는 없습니다. 일반 도구 호출은 권한 모드를 따르며 기본값은 모두 허용입니다. rm, git reset --hard, 강제 푸시 같은 호출은 매번 확인하고, 대답할 사람이 없으면 거부합니다.",
        },
      ],
    },
    featuresCta: {
      title: "pipishrimp 설치",
      body: "brew tap mammut001/tap 다음에 brew install pipishrimp. macOS와 Linux용 릴리스 아카이브는 GitHub에 있습니다.",
    },
    architecture: {
      title: "아키텍처",
      subtitle: "PipiShrimp가 어떻게 조립되어 있는가",
      intro:
        "PipiShrimp는 Rust 에이전트 코어이고 클라이언트가 둘입니다. pipishrimp 터미널, 그리고 Tauri 데스크톱 앱. 코어가 세션, 도구, 권한을 갖고, 클라이언트가 화면을 갖습니다.",
      layers: [
        {
          title: "pipishrimp CLI",
          description: "Rust 바이너리 하나. 대화형 터미널, 한 번 실행하는 pipishrimp run, pipishrimp research, pipishrimp doctor, 그리고 다른 프런트엔드를 위한 pipishrimp serve.",
        },
        {
          title: "Rust 코어",
          description: "세션 런타임, 도구 디스패치, 권한, 제공자 스트리밍은 Rust crate에 있습니다. engine, core, protocol, runtime. 이 crate들은 Tauri에 의존하지 않습니다.",
        },
        {
          title: "코어 프로토콜",
          description: "클라이언트는 줄바꿈으로 구분된 JSON 위의 JSON-RPC를 말합니다. 데스크톱과 터미널은 입력을 보내고 이벤트를 그립니다. 에이전트 루프는 돌리지 않습니다.",
        },
        {
          title: "데스크톱 클라이언트",
          description: "Tauri 앱은 pipishrimp serve 위의 React 인터페이스입니다. CLI 혼자서는 없는 능력, 예를 들어 브라우저를 제공할 수 있습니다.",
        },
        {
          title: "모델 제공자",
          description: "어댑터가 Anthropic, Gemini, MiniMax 또는 OpenAI 호환 엔드포인트에서 토큰과 도구 호출을 스트리밍합니다. 코어의 나머지는 제공자를 특별 취급하지 않습니다.",
        },
        {
          title: "로컬 저장",
          description: "SQLite는 CLI와 데스크톱이 공유합니다. API 키는 OS 키체인에, secret service가 없으면 0600 파일에 둡니다.",
        },
      ],
      flow: {
        title: "메시지를 보내면 무슨 일이 일어나는가",
        description:
          "한 턴은 여섯 단계를 거칩니다. 각 단계는 코어에 있으므로 터미널과 데스크톱이 같은 세션을 봅니다.",
        steps: [
        {
          title: "1. 캡처",
          description: "클라이언트가 프로토콜로 메시지를 보냅니다. 코어가 세션에 붙이고 SQLite에 씁니다.",
        },
        {
          title: "2. 컨텍스트 조립",
          description: "이전 턴을 세 층으로 압축해 긴 세션도 모델의 컨텍스트 창에 들어가게 합니다.",
        },
        {
          title: "3. 모델 호출",
          description: "제공자 어댑터가 토큰을 스트리밍합니다. 모델이 도구를 요청하는 즉시 호출이 나갑니다.",
        },
        {
          title: "4. 도구 디스패치",
          description: "코어가 도구를 실행합니다. 일반 호출은 권한 모드를 따르며 기본값은 모두 허용입니다. 파괴적 호출은 매번 묻고, 물어볼 사람이 없는 headless 실행과 워커는 거부합니다.",
        },
        {
          title: "5. 결과 스트리밍",
          description: "도구 출력이 같은 프로토콜로 터미널이나 데스크톱 UI에 돌아옵니다.",
        },
        {
          title: "6. 저장",
          description: "끝난 턴은 이 기기의 SQLite에 커밋됩니다. 다음 메시지는 같은 세션을 이어 갑니다.",
        },
        ],
      },
      security: {
        title: "보안 모델",
        description:
          "PipiShrimp는 프로젝트나 대화를 우리가 운영하는 서버로 보내지 않습니다. 모델 호출은 설정한 제공자로 갑니다. 그 외에는 로컬에 남고, 승인한 도구가 네트워크에 닿을 때만 예외입니다. 예를 들어 브라우저 동작.",
        items: [
        "세션과 도구 로그는 로컬 SQLite에 있습니다. 제품 텔레메트리는 없습니다.",
        "기본 권한 모드는 일반 도구 호출을 묻지 않고 실행합니다. 신뢰하는 프로젝트에서 쓰세요.",
        "파괴적 명령은 모든 모드에서 매번 확인합니다. 사람이 없는 실행과 워커는 거부합니다.",
        "묶인 프로젝트 폴더는 파일 도구를 그 폴더 안에 가둡니다.",
        "API 키는 데이터베이스가 아니라 OS 키체인에 있습니다. secret service가 없으면 0600 파일로 떨어지고, 제공자 환경 변수만 넘기면 아무것도 저장하지 않을 수 있습니다.",
        ],
      },
      openSource: {
        title: "공개적으로 만듭니다",
        description:
          "PipiShrimp는 오픈 소스입니다. 이 페이지의 아키텍처가 출시되는 crate와 같아야 합니다. 다르면 버그입니다.",
      },
    },
    changelog: {
      title: "변경 로그",
      subtitle: "최신 업데이트 및 개선 사항",
      loading: "커밋 로드 중...",
      error: "커밋 로드 실패",
      viewOnGithub: "GitHub에서 보기",
      errorTitle: "변경 로그를 불러올 수 없습니다",
      errorGeneric: "최신 커밋을 가져오는 중 문제가 발생했습니다. 다시 시도하거나 GitHub에서 직접 확인하세요.",
      errorTimeout: "GitHub 요청이 시간 초과되었습니다. 잠시 후 다시 시도하세요.",
      errorNetwork: "GitHub에 연결할 수 없습니다. 연결을 확인하고 다시 시도하세요.",
      errorRateLimited: "GitHub에서 일시적으로 요청을 제한했습니다. 몇 분 후 다시 시도하거나 GitHub에서 직접 커밋을 확인하세요.",
      empty: "표시할 커밋이 없습니다.",
      retry: "다시 시도",
      refreshing: "새로 고치는 중...",
      cacheHint: "이 목록은 약 {seconds}분마다 새로 고쳐집니다.",
    },
    footer: {
      copyright: "모든 권리 보유.",
      builtWith: "만든 곳",
    },
    a11y: {
      skip: "본문으로 건너뛰기",
    },
    notFound: {
      title: "페이지를 찾을 수 없습니다",
      description:
        "찾고 계신 페이지가 존재하지 않거나 이동되었습니다. 아래 페이지 중 하나를 선택해 계속 진행하세요.",
      goHome: "홈으로",
      seeFeatures: "기능 보기",
      readChangelog: "변경 로그 보기",
      openGithub: "GitHub 열기",
    },
  },
  vi: {
    nav: {
      home: "Trang chủ",
      about: "Giới thiệu",
      features: "Tính năng",
      architecture: "Kiến trúc",
      changelog: "Nhật ký thay đổi",
    },
    header: {
      download: "Tải CLI",
      github: "GitHub",
    },
    hero: {
      title: "PipiShrimp",
      subtitle: "Lõi agent ưu tiên cục bộ, với terminal và ứng dụng desktop",
      description: "pipishrimp là runtime agent viết bằng Rust. Giao diện terminal và ứng dụng desktop Tauri đều là client của cùng một lõi. Dự án, công cụ và lịch sử hội thoại ở lại trên máy của bạn.",
      downloadCli: "Tải CLI",
      platforms: "macOS và Linux",
      brewLabel: "Cài bằng Homebrew",
      version: "CLI",
    },
    home: {
      whyTitle: "Vì sao PipiShrimp",
      whySubtitle: "Vòng lặp agent nằm trong một binary. Terminal và ứng dụng desktop là client của nó.",
      ctaTitle: "Cài CLI",
      ctaBody: "Homebrew trên macOS và Linux, hoặc một bản phát hành. Ứng dụng desktop nói chuyện với cùng một lõi.",
    },
    about: {
      title: "Giới thiệu",
      description: "PipiShrimp giữ runtime agent trong một lõi Rust. Terminal và ứng dụng desktop là client của lõi đó, nên công cụ, quyền và lịch sử phiên không phụ thuộc cửa sổ nào đang mở.",
      features: {
        title: "Tính năng chính",
        ai: {
          title: "Nhiều nhà cung cấp mô hình",
          description: "Anthropic, Gemini, MiniMax và endpoint tương thích OpenAI, với phản hồi streaming và gọi công cụ.",
        },
        privacy: {
          title: "Công cụ cục bộ, lịch sử cục bộ",
          description: "Shell, tệp và tìm kiếm chạy trên máy này. Phiên nằm trong SQLite. Khóa API ở lại trong keychain của hệ điều hành.",
        },
        fast: {
          title: "Một binary",
          description: "CLI pipishrimp là một binary Rust: terminal tương tác, pipishrimp run cho một tác vụ, và pipishrimp serve cho các giao diện khác.",
        },
      },
      thanks: {
        title: "Lời Cảm Ơn",
        lobsterai: {
          description: "LobsterAI PageAgent của Alibaba cung cấp nguồn cảm hứng và tài liệu tham khảo kiến trúc cho hệ thống agent của chúng tôi.",
        },
        sponsor: {
          badge: "Nhà tài trợ",
        },
        minimax: {
          description: "MiniMax hào phóng tài trợ dự án này với credit API và hỗ trợ kỹ thuật cho các khả năng AI.",
        },
        github: "Xem trên GitHub",
        visitWebsite: "Truy cập trang web",
      },
    },
    features: {
      title: "Tính năng",
      subtitle: "Những gì lõi làm được, từ client nào cũng vậy.",
      list: [
        {
          title: "Một lõi, hai client",
          description: "CLI pipishrimp và ứng dụng desktop Tauri nói cùng một giao thức. Ứng dụng desktop chạy pipishrimp serve và hiển thị phiên. Nó không sở hữu vòng lặp agent.",
        },
        {
          title: "Nhiều nhà cung cấp mô hình",
          description: "Anthropic, Gemini, MiniMax và API tương thích OpenAI. Adapter xử lý streaming, gọi công cụ và hủy.",
        },
        {
          title: "Công cụ cục bộ",
          description: "Shell, đọc và ghi tệp, và tìm kiếm chạy trên máy của bạn. Đầu ra chảy trở lại phiên.",
        },
        {
          title: "Công cụ trình duyệt",
          description: "Khi có client desktop, agent có thể điều khiển trình duyệt qua Chrome DevTools Protocol: snapshot, ảnh màn hình và thao tác trên trang.",
        },
        {
          title: "Orchestrator",
          description: "Luồng chính có thể giao việc đọc và viết mã cho worker, với bộ công cụ riêng, khóa ghi và báo cáo chi phí.",
        },
        {
          title: "Workflow",
          description: "Workflow nhiều bước, tuần tự, song song hoặc rẽ nhánh. Trình sửa workflow nằm ở client desktop.",
        },
        {
          title: "Vòng nghiên cứu",
          description: "pipishrimp research thử từng thay đổi trong git worktree cho đến khi chỉ số ngừng cải thiện.",
        },
        {
          title: "Nén ngữ cảnh",
          description: "Microcompact, bộ nhớ phiên và bản tóm tắt đầy đủ giữ phiên dài trong cửa sổ ngữ cảnh của mô hình.",
        },
        {
          title: "Plugin và MCP",
          description: "Cài plugin và kết nối máy chủ Model Context Protocol, từ cùng một lõi mà CLI và desktop dùng chung.",
        },
        {
          title: "Bộ nhớ dự án",
          description: "Hội thoại nằm trong SQLite. Một dự án cũng có thể giữ ghi chú lâu hơn trong .pipi-shrimp/core.md.",
        },
        {
          title: "Lệnh phá hủy phải xác nhận mỗi lần",
          description: "Không có sandbox. Lệnh thông thường theo chế độ quyền, mặc định là cho phép tất cả. rm, git reset --hard, force-push và các lệnh tương tự vẫn hỏi mỗi lần, và bị từ chối khi không có ai trả lời.",
        },
      ],
    },
    featuresCta: {
      title: "Cài pipishrimp",
      body: "brew tap mammut001/tap, rồi brew install pipishrimp. Bản phát hành cho macOS và Linux nằm trên GitHub.",
    },
    architecture: {
      title: "Kiến trúc",
      subtitle: "PipiShrimp được lắp như thế nào",
      intro:
        "PipiShrimp là một lõi agent Rust với hai client: terminal pipishrimp, và ứng dụng desktop Tauri. Lõi sở hữu phiên, công cụ và quyền. Client sở hữu màn hình.",
      layers: [
        {
          title: "CLI pipishrimp",
          description: "Một binary Rust. Terminal tương tác, pipishrimp run cho một tác vụ headless, pipishrimp research, pipishrimp doctor, và pipishrimp serve cho các giao diện khác.",
        },
        {
          title: "Lõi Rust",
          description: "Runtime phiên, điều phối công cụ, quyền và streaming nhà cung cấp nằm trong các crate Rust: engine, core, protocol và runtime. Các crate này không phụ thuộc Tauri.",
        },
        {
          title: "Giao thức lõi",
          description: "Client nói JSON-RPC trên JSON ngăn bởi xuống dòng. Ứng dụng desktop và terminal gửi đầu vào và vẽ sự kiện. Chúng không chạy vòng lặp agent.",
        },
        {
          title: "Client desktop",
          description: "Ứng dụng Tauri là giao diện React phía trên pipishrimp serve. Nó có thể cung cấp những gì CLI không tự có, kể cả trình duyệt.",
        },
        {
          title: "Nhà cung cấp mô hình",
          description: "Một adapter stream token và lời gọi công cụ từ Anthropic, Gemini, MiniMax hoặc endpoint tương thích OpenAI. Phần còn lại của lõi không phân biệt nhà cung cấp.",
        },
        {
          title: "Lưu trữ cục bộ",
          description: "SQLite được CLI và desktop dùng chung. Khóa API nằm trong keychain của hệ điều hành, hoặc tệp 0600 khi máy không có secret service.",
        },
      ],
      flow: {
        title: "Chuyện gì xảy ra khi bạn gửi một tin",
        description:
          "Một lượt đi qua sáu bước. Mỗi bước nằm trong lõi, nên terminal và desktop nhìn thấy cùng một phiên.",
        steps: [
        {
          title: "1. Ghi nhận",
          description: "Client gửi tin qua giao thức. Lõi nối nó vào phiên và ghi vào SQLite.",
        },
        {
          title: "2. Dựng ngữ cảnh",
          description: "Các lượt trước được nén theo ba lớp để phiên dài vẫn vừa cửa sổ ngữ cảnh của mô hình.",
        },
        {
          title: "3. Gọi mô hình",
          description: "Adapter nhà cung cấp stream token về. Lời gọi công cụ được phát ngay khi mô hình yêu cầu.",
        },
        {
          title: "4. Điều phối công cụ",
          description: "Lõi chạy công cụ. Lệnh thường theo chế độ quyền, mặc định là cho phép tất cả. Lệnh phá hủy hỏi mỗi lần, và bị từ chối ở lần chạy headless cũng như worker không có ai để hỏi.",
        },
        {
          title: "5. Stream kết quả",
          description: "Đầu ra công cụ chảy ngược qua cùng giao thức, tới terminal hoặc giao diện desktop.",
        },
        {
          title: "6. Lưu lại",
          description: "Lượt kết thúc được commit vào SQLite trên máy này. Tin tiếp theo tiếp tục cùng phiên.",
        },
        ],
      },
      security: {
        title: "Mô hình bảo mật",
        description:
          "PipiShrimp không gửi dự án hay hội thoại của bạn tới một máy chủ do chúng tôi vận hành. Lời gọi mô hình đi tới nhà cung cấp bạn đã cấu hình. Phần còn lại ở cục bộ, trừ khi một công cụ bạn đã duyệt tự chạm mạng, chẳng hạn một thao tác trình duyệt.",
        items: [
        "Phiên và nhật ký công cụ nằm trong SQLite cục bộ. Không có telemetry sản phẩm.",
        "Chế độ quyền mặc định chạy lệnh thường mà không hỏi. Hãy dùng nó trong một dự án bạn tin.",
        "Lệnh phá hủy được xác nhận mỗi lần, ở mọi chế độ. Lần chạy headless và worker không người trực từ chối chúng.",
        "Một thư mục dự án đã gắn giữ công cụ tệp bên trong thư mục đó.",
        "Khóa API nằm trong keychain, không nằm trong cơ sở dữ liệu. Không có secret service thì rơi về tệp 0600, hoặc bạn truyền biến môi trường của nhà cung cấp và không lưu gì cả.",
        ],
      },
      openSource: {
        title: "Xây công khai",
        description:
          "PipiShrimp là mã nguồn mở. Kiến trúc trên trang này khớp với các crate được phát hành. Lệch là một bug.",
      },
    },
    changelog: {
      title: "Nhật ký thay đổi",
      subtitle: "Cập nhật và cải tiến mới nhất",
      loading: "Đang tải commits...",
      error: "Tải commits thất bại",
      viewOnGithub: "Xem trên GitHub",
      errorTitle: "Không thể tải nhật ký thay đổi",
      errorGeneric: "Đã xảy ra sự cố khi tải các commit mới nhất. Vui lòng thử lại hoặc xem trực tiếp trên GitHub.",
      errorTimeout: "Yêu cầu tới GitHub đã hết thời gian. Vui lòng thử lại sau.",
      errorNetwork: "Không thể kết nối tới GitHub. Kiểm tra kết nối và thử lại.",
      errorRateLimited: "GitHub tạm thời giới hạn yêu cầu. Vui lòng thử lại sau vài phút hoặc xem các commit trực tiếp trên GitHub.",
      empty: "Chưa có commit nào để hiển thị.",
      retry: "Thử lại",
      refreshing: "Đang làm mới...",
      cacheHint: "Danh sách này được làm mới khoảng mỗi {seconds} phút.",
    },
    footer: {
      copyright: "Mọi quyền được bảo lưu.",
      builtWith: "Được xây dựng với",
    },
    a11y: {
      skip: "Chuyển tới nội dung chính",
    },
    notFound: {
      title: "Không tìm thấy trang",
      description:
        "Trang bạn đang tìm không tồn tại hoặc đã được di chuyển. Hãy chọn một trang bên dưới để tiếp tục.",
      goHome: "Về trang chủ",
      seeFeatures: "Xem tính năng",
      readChangelog: "Đọc nhật ký thay đổi",
      openGithub: "Mở GitHub",
    },
  },
};
