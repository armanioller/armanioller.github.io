(() => {
  const RELEASE_FALLBACK = {
    version: "v1.0.0-beta.25",
    downloadUrl: "https://github.com/armanioller/BREU-releases/releases/latest/download/BREU-Setup-1.0.0-beta.25.exe",
    sizeMb: "73.7 MB",
    sha256: "69c48c10cb726b705439f3c01c8d497acc9f27fd2b1b632dc276afca8601665a"
  };

  const I18N = {
    pt: {
      htmlLang: "pt-BR",
      mascotAlt: "Mascote oficial do BREU",
      pageTitle: "BREU — Mensageiro leve e moderno para o Second Life",
      pageDesc: "BREU é um mensageiro leve, rápido e moderno para o Second Life: IM com tradução neural, Nudge com miado real, 0% GPU no chat, Provador 3D, HUDs clicáveis, Friend Cam P2P criptografada e plugins oficiais assinados.",
      nav: {
        betaTag: "BETA",
        showcase: "Capturas",
        features: "Recursos",
        plugins: "Plugins",
        security: "Segurança",
        faq: "FAQ",
        download: "Baixar"
      },
      hero: {
        platform: "Windows 10 / 11 (64-bit)",
        free: "100% Grátis",
        title: "O mensageiro que o Second Life sempre mereceu.",
        subtitle: "Converse com amigos, mande Nudges com miado real, explore o guia de Destinos SL sem navegador pesado, teste looks no Provador 3D com iluminação PBR e luz giratória 360°, use suas HUDs e compartilhe fotos ou Friend Cam P2P — com 0% de GPU no modo chat.",
        ctaPrimary: "Baixar BREU para Windows",
        ctaSecondary: "Ver telas do app",
        metaInstaller: "Instalador próprio (.exe)",
        metaNoDeps: "Sem dependências extras",
        metaNotes: "Notas da versão ↗",
        stageOnline: "Online no Second Life"
      },
      metrics: {
        gpu: "GPU no modo chat",
        p2p: "Friend Cam P2P",
        langs: "Idiomas nativos",
        plugins: "Plugins assinados"
      },
      showcase: {
        kicker: "INTERFACE REAL",
        title: "Feito para ficar aberto o dia todo.",
        subtitle: "Capturas reais do BREU no idioma que você escolher — design escuro limpo, 100% quadrado e sem excesso de bordas.",
        tabContacts: "Contatos & Status",
        tabIm: "IM + Tradutor",
        tabNudge: "Nudge (Miado)",
        tabLocal: "Chat Local & Land",
        tabPlugins: "Plugins & Mobile",
        tabProfile: "Perfil Integrado",
        tabDestinations: "Destinos SL",
        zoomHint: "Clique na imagem acima para abrir em tela cheia",
        shots: {
          contacts: {
            idx: "01 / 07",
            file: "contacts.png",
            title: "Contatos, 10 status, música ao vivo e multi-conta",
            desc: "Organize favoritos, veja quem está online usando BREU, escreva sua frase rápida com emojis, abra outra conta (Alt) com 1 clique e exiba a música do seu PC.",
            bullets: [
              "10 status estilo MSN + frase pessoal com emojis coloridos",
              "Atalho 1-clique para abrir outra conta (Alt) simultaneamente",
              "Rádio da land ao vivo e relógio SLT com saldo L$ sempre visível"
            ]
          },
          im: {
            idx: "02 / 07",
            file: "im.png",
            title: "IM limpo com Tradutor, Ctrl+V de fotos, 3D e Friend Cam",
            desc: "As conversas abrem leves em texto puro com olhinho de confirmação de leitura. Cole fotos via Ctrl+V ou arraste imagens, ative o 3D na mesma land ou ligue a Friend Cam P2P.",
            bullets: [
              "Tradução neural inline + Ctrl+V e arrastar-e-soltar imagens no IM",
              "Cena 3D compartilhada na mesma land funciona até com quem usa Firestorm",
              "Friend Cam P2P com duplo consentimento e olhinho de visualização"
            ]
          },
          nudge: {
            idx: "03 / 07",
            file: "nudge.png",
            title: "Nudge clássico com janela tremendo e miado real",
            desc: "Bateu saudade do MSN? Clique em Nudge para chamar a atenção de um amigo no BREU: a janela chacoalha na tela e toca o miado real do mascote.",
            bullets: [
              "Chacoalha a janela de IM e toca som real de miado do BREU",
              "Trabalha pelo canal silencioso do SL sem poluir quem usa outros viewers",
              "Funciona tanto no desktop quanto pelo plugin Mobile Companion"
            ]
          },
          local: {
            idx: "04 / 07",
            file: "local.png",
            title: "Chat Local, Minimapa e Painel da Land (0% GPU)",
            desc: "Acompanhe o chat da região em canais públicos ou /canal, veja avatares próximos no radar, siga amigos e teleporte para suas landmarks instantaneamente.",
            bullets: [
              "Radar em tempo real com distância e menu rápido (IM, Perfil, Seguir, TP)",
              "Player da rádio da land integrado com controle de volume",
              "Zero uso de placa de vídeo enquanto navega pelo chat local"
            ]
          },
          plugins: {
            idx: "05 / 07",
            file: "plugins.png",
            title: "Plugins Oficiais Assinados + Mobile Companion (Rede Local)",
            desc: "Ative somente o que você usa. Baixe módulos oficiais direto no catálogo interno e use o BREU pelo celular na sua própria rede Wi-Fi local (LAN) via QR Code + PIN.",
            bullets: [
              "Tradutor Ao Vivo grátis com 8 motores neurais e 29 idiomas",
              "Mobile Companion somente na rede Wi-Fi local (mesma rede do PC) com rádio no celular e Bandeja Silenciosa",
              "Modo Pânico (Boss Key) que oculta tudo instantaneamente"
            ]
          },
          profile: {
            idx: "06 / 07",
            file: "profile.png",
            title: "Seu Perfil SL completo dentro da janela principal",
            desc: "Edite seu Perfil SL, 1ª Vida, Interesses, Grupos e Picks de forma limpa e organizada — incluindo upload de foto gratuito (L$ 0) ou escolha direto do inventário.",
            bullets: [
              "Upload gratuito de foto de perfil (L$ 0) ou seleção do inventário",
              "Contador de caracteres em tempo real e salvamento direto no SL",
              "Perfis de amigos abrem em janelas dedicadas amplas e centralizadas"
            ]
          },
          destinations: {
            idx: "07 / 07",
            file: "destinations.png",
            title: "Guia de Destinos do Second Life 100% nativo e instantâneo",
            desc: "Navegue pelas categorias oficiais do SL, filtre por G/M/A, salve favoritos, busque em todo o grid via protocolo UDP nativo e teleporte em 1 clique — sem navegador pesado.",
            bullets: [
              "Zero Chromium/WebView: carrega em milissegundos com cache local inteligente",
              "Busca nativa no grid inteiro do Second Life + suporte direto a colar SLURL",
              "Teleporte em 1 clique abrindo o Chat Local da nova região automaticamente"
            ]
          }
        }
      },
      features: {
        kicker: "RECURSOS PRINCIPAIS",
        title: "Tudo o que você usa no SL, sem o peso de um viewer gigante.",
        f1Title: "Ultraleve (0% GPU no chat)",
        f1Desc: "Fique online no Second Life o dia inteiro trabalhando ou jogando outras coisas. O motor OpenGL 3D só liga sob demanda e reduz a GPU automaticamente em pose parada.",
        f2Title: "Provador 3D PBR, Luz 360° & HUDs",
        f2Desc: "Motor PBR glTF 2.0 com sombras nítidas, câmera suave, controle de luz 360°, Foto HD sem HUDs com 1 clique, partículas reais e clique direto nas suas HUDs do SL.",
        f3Title: "Friend Cam P2P Criptografada",
        f3Desc: "Transmita um recorte ao vivo do seu avatar para amigos pela Internet em P2P com criptografia AES-256-GCM em RAM, duplo consentimento de IP e envio de fotos no IM.",
        f4Title: "Rádio da Land & Tocando Agora",
        f4Desc: "Ouça o stream de áudio da região com controle de volume integrado e mostre automaticamente no seu perfil a música que está tocando no seu PC.",
        f5Title: "Social estilo MSN no SL",
        f5Desc: "Nudge com miado real do BREU e janela tremendo, olhinho de leitura, 10 status personalizados, auto-resposta, grupos, teleporte, pagar L$ e 5 temas ao vivo.",
        f6Title: "Destinos SL, Perfil & Multi-Conta",
        f6Desc: "Guia nativo de Destinos com busca UDP e teleporte 1-clique, edição de perfil SL com foto grátis (L$ 0), Ctrl+V de fotos no IM, abrir outra conta (Alt) e updates em 1 clique."
      },
      plugins: {
        kicker: "ECOSSISTEMA MODULAR",
        title: "Plugins oficiais assinados. Instale só o que quiser.",
        subtitle: "Zero peso extra: cada módulo é baixado em 1 clique dentro do próprio BREU e verificado por assinatura criptográfica ECDSA P-256.",
        official: "OFICIAL",
        p1Title: "Tradutor Ao Vivo",
        p1Desc: "100% gratuito com 8 motores neurais em 29 idiomas. Ative por janela de IM ou Chat Público com memorização automática por contato.",
        p1Tag1: "29 idiomas",
        p1Tag2: "8 motores grátis",
        p2Title: "BREU Mobile Companion (Rede Local)",
        p2Desc: "Funciona exclusivamente na sua rede Wi-Fi local (LAN — mesma rede do PC, sem servidor externo): escaneie o QR Code + PIN e use IMs, tradutor, Chat Local com Seguir, rádio da land no celular, Friend Cam, HUDs e Modo Bandeja Silenciosa no PC.",
        p2Tag1: "Só rede Wi-Fi local (LAN)",
        p2Tag2: "Bandeja Silenciosa",
        p3Title: "Modo Pânico (Boss Key)",
        p3Desc: "Inspirado no clássico MSN Plus!: um atalho secreto global esconde instantaneamente todas as janelas, pausa o som e oculta até o ícone da bandeja do Windows — restaurando tudo com o mesmo atalho.",
        p3Tag1: "Atalho global",
        p3Tag2: "100% discreto"
      },
      security: {
        kicker: "TRANSPARÊNCIA & PRIVACIDADE",
        title: "Sua conta fala direto com o Second Life.",
        s1: "<strong>Sem servidor intermediário:</strong> seu login vai direto aos servidores oficiais da Linden Lab. Nunca coletamos senhas nem conversas.",
        s2: "<strong>Cofre DPAPI do Windows:</strong> contas salvas ficam criptografadas com chave exclusiva do seu usuário do Windows.",
        s3: "<strong>Duplo consentimento na Friend Cam:</strong> nenhum IP é trocado nem frame enviado antes de ambos clicarem para assistir, com AES-256-GCM 100% em RAM.",
        s4: "<strong>Plugins oficiais verificados:</strong> o BREU rejeita qualquer pacote sem assinatura digital oficial ECDSA P-256.",
        reqTitle: "Requisitos do Sistema",
        reqOsLabel: "Sistema",
        reqDiskLabel: "Tamanho",
        reqSelfContained: "autocontido",
        reqGpuLabel: "Vídeo",
        reqGpuVal: "Qualquer PC para chat; OpenGL 3.3+ para 3D",
        reqLangLabel: "Idiomas",
        smartTitle: "Aviso do Windows SmartScreen no Beta",
        smartDesc: "Como o BREU é um projeto independente recém-lançado em Beta, o Windows Defender pode exibir \"O Windows protegeu o computador\". Basta clicar em <strong>Mais informações</strong> → <strong>Executar assim mesmo</strong>.",
        copySha: "Copiar",
        copiedSha: "Copiado ✓"
      },
      faq: {
        title: "Perguntas Frequentes",
        q1: "O BREU é gratuito? Precisa de código de convite?",
        a1: "Sim, o BREU é 100% gratuito e está em Beta Aberto — não precisa de código de convite. Basta baixar o instalador, entrar com sua conta do Second Life e usar.",
        q2: "Preciso desinstalar o Firestorm ou o viewer oficial?",
        a2: "Não! O BREU é instalado na sua pasta de usuário e convive normalmente com qualquer outro viewer. Você só não pode ficar logado com a mesma conta em dois clientes ao mesmo tempo (regra do próprio Second Life).",
        q3: "Como funcionam as atualizações do BREU?",
        a3: "O BREU verifica automaticamente novas versões no GitHub Releases oficial e permite atualizar com 1 clique mantendo todas as suas configurações, histórico e plugins intactos.",
        q4: "Existe versão para Linux ou macOS?",
        a4: "Nesta fase Beta o foco está 100% no Windows 10/11 para garantir máxima estabilidade e desempenho 3D. Uma versão nativa para Linux e macOS está no nosso roadmap futuro após a v1.0.",
        q5: "Encontrei um bug ou quero sugerir algo — como falar com o criador?",
        a5: "Dentro do próprio BREU existe o botão \"Reportar Bug\" no topo da janela: ele envia um Notecard organizado direto para Armani Oller dentro do Second Life."
      },
      cta: {
        title: "Pronto para entrar no BREU?",
        subtitle: "Baixe agora gratuitamente, instale em segundos e leve a leveza de volta ao seu Second Life.",
        button: "Baixar BREU Agora"
      },
      footer: {
        disclaimer: "BREU é um mensageiro independente criado por Armani Oller para a comunidade do Second Life. Second Life e Linden Lab são marcas registradas da Linden Research, Inc. Este projeto não é afiliado nem endossado pela Linden Research, Inc."
      }
    },

    en: {
      htmlLang: "en",
      mascotAlt: "BREU official black cat mascot",
      pageTitle: "BREU — Lightweight & Modern Second Life Messenger",
      pageDesc: "BREU is a fast, modern messenger for Second Life: IM with live neural translation, classic Nudge with real cat meow, 0% GPU in chat mode, 3D Fitting Room, clickable SL HUDs, encrypted P2P Friend Cam, and signed official plugins.",
      nav: {
        betaTag: "BETA",
        showcase: "Screenshots",
        features: "Features",
        plugins: "Plugins",
        security: "Security",
        faq: "FAQ",
        download: "Download"
      },
      hero: {
        platform: "Windows 10 / 11 (64-bit)",
        free: "100% Free",
        title: "The messenger Second Life always deserved.",
        subtitle: "Chat with friends, send Nudges with a real cat meow, explore SL Destinations without a heavy browser, try outfits in the PBR 3D Fitting Room with 360° studio lighting, click your SL HUDs, and share photos or P2P Friend Cam — at 0% GPU while chatting.",
        ctaPrimary: "Download BREU for Windows",
        ctaSecondary: "See the app screens",
        metaInstaller: "Standalone installer (.exe)",
        metaNoDeps: "Zero extra dependencies",
        metaNotes: "Release notes ↗",
        stageOnline: "Online in Second Life"
      },
      metrics: {
        gpu: "GPU in chat mode",
        p2p: "P2P Friend Cam",
        langs: "Native languages",
        plugins: "Signed plugins"
      },
      showcase: {
        kicker: "REAL INTERFACE",
        title: "Built to stay open all day.",
        subtitle: "Real BREU screenshots automatically matching your chosen language — clean 100% square dark UI without cluttered nested borders.",
        tabContacts: "Contacts & Status",
        tabIm: "IM + Translator",
        tabNudge: "Nudge (Meow)",
        tabLocal: "Local Chat & Land",
        tabPlugins: "Plugins & Mobile",
        tabProfile: "Inline Profile",
        tabDestinations: "SL Places",
        zoomHint: "Click the image above to open fullscreen",
        shots: {
          contacts: {
            idx: "01 / 07",
            file: "contacts.png",
            title: "Contacts, 10 statuses, Now Playing & Multi-Account",
            desc: "Pin favorites, spot friends online on BREU, set a personal status message with color emojis, open another account (Alt) in 1 click, and share what's playing on your PC.",
            bullets: [
              "10 MSN-style statuses + personal message with color emojis",
              "1-click shortcut to launch another SL account (Alt) side by side",
              "Live parcel radio toggle, SLT clock & L$ balance always visible"
            ]
          },
          im: {
            idx: "02 / 07",
            file: "im.png",
            title: "Clean IM with Translator, Ctrl+V photos, 3D & Friend Cam",
            desc: "Chats open lightweight in pure text with cat-eye read receipts. Paste or drop images directly into IM, open a shared same-region 3D view, or launch encrypted P2P Friend Cam.",
            bullets: [
              "Inline neural translation + Ctrl+V & drag-and-drop image sharing",
              "Shared same-land 3D view works even with friends on Firestorm",
              "Double-consent P2P Friend Cam with cat-eye read receipts"
            ]
          },
          nudge: {
            idx: "03 / 07",
            file: "nudge.png",
            title: "Classic Nudge with window shake & real cat meow",
            desc: "Miss classic MSN Messenger? Hit Nudge to get a friend's attention on BREU: their IM window shakes right on screen accompanied by our real BREU cat meow.",
            bullets: [
              "Shakes the IM window and plays BREU's authentic cat meow",
              "Sent silently over SL protocol without spamming non-BREU viewers",
              "Works seamlessly on desktop and via the Mobile Companion plugin"
            ]
          },
          local: {
            idx: "04 / 07",
            file: "local.png",
            title: "Local Chat, Minimap & Land Hub (0% GPU)",
            desc: "Follow region chat and /channel commands, track nearby avatars on the radar, follow friends, and teleport to your favorite landmarks instantly.",
            bullets: [
              "Real-time radar with distance and quick menu (IM, Profile, Follow, TP)",
              "Built-in parcel audio stream player with volume slider",
              "Zero GPU usage while hanging out in local chat"
            ]
          },
          plugins: {
            idx: "05 / 07",
            file: "plugins.png",
            title: "Signed Official Plugins + Mobile Companion (Local Wi-Fi)",
            desc: "Install only what you actually use. Download official modules right from the built-in catalog and control BREU from your phone exclusively on your local Wi-Fi network (LAN) via QR Code + PIN.",
            bullets: [
              "Free Live Translator with 8 neural engines and 29 languages",
              "Mobile Companion on local Wi-Fi only (same network as your PC) with phone radio & Silent PC Tray",
              "Panic Boss Key that hides everything in a millisecond"
            ]
          },
          profile: {
            idx: "06 / 07",
            file: "profile.png",
            title: "Your full SL Profile right inside the main window",
            desc: "Edit your SL Profile, 1st Life, Interests, Groups, and Picks cleanly — including free L$ 0 profile photo uploads or picking directly from inventory.",
            bullets: [
              "Free L$ 0 profile photo upload or inline inventory texture picker",
              "Live character counters and instant Second Life sync",
              "Friends' profiles open in wide, centered dedicated windows"
            ]
          },
          destinations: {
            idx: "07 / 07",
            file: "destinations.png",
            title: "100% Native, Instant Second Life Destination Guide",
            desc: "Browse official SL categories, filter by G/M/A maturity, save favorites, search the entire grid over native UDP, and teleport in 1 click — zero sluggish embedded browser.",
            bullets: [
              "Zero Chromium/WebView overhead with smart disk + RAM thumbnail cache",
              "Native grid-wide SL search plus instant SLURL paste-and-teleport",
              "One-click teleport automatically switches you right into Local Chat"
            ]
          }
        }
      },
      features: {
        kicker: "CORE CAPABILITIES",
        title: "Everything you need in SL, without a heavy viewer.",
        f1Title: "Ultra-Light (0% GPU in chat)",
        f1Desc: "Stay logged into Second Life all day while working or playing other games. The OpenGL 3D engine only runs on demand and automatically idles cool on static poses.",
        f2Title: "PBR 3D Fitting Room, 360° Light & HUDs",
        f2Desc: "glTF 2.0 PBR shading with razor-sharp studio shadows, damped camera orbit, 360° rotatable key light, 1-click HUD-free HD Photo, live particles, and clickable SL HUDs.",
        f3Title: "Encrypted P2P Friend Cam",
        f3Desc: "Stream a live crop of your avatar to friends across the Internet over P2P with in-RAM AES-256-GCM encryption, double-consent IP privacy, and instant photo sharing.",
        f4Title: "Parcel Radio & Now Playing",
        f4Desc: "Listen to the parcel's live music stream with built-in volume controls and automatically display what you're listening to on your PC.",
        f5Title: "MSN-Style Social for SL",
        f5Desc: "Window-shaking Nudges with a real cat meow, cat-eye read receipts, 10 custom statuses, auto-responder, groups, teleports, Pay L$, and 5 live accent themes.",
        f6Title: "SL Places, Profile & Multi-Account",
        f6Desc: "Native SL Destination Guide with UDP search & 1-click TP, SL Profile editor with free L$ 0 photo upload, Ctrl+V IM photos, 1-click Alt launch, and auto-updates."
      },
      plugins: {
        kicker: "MODULAR ECOSYSTEM",
        title: "Signed official plugins. Load only what you need.",
        subtitle: "Zero bloat: install optional modules in 1 click directly inside BREU, verified via ECDSA P-256 cryptographic signatures.",
        official: "OFFICIAL",
        p1Title: "Live Translator",
        p1Desc: "100% free with 8 neural translation engines across 29 languages. Toggle independently per IM or Public Chat with automatic per-contact memory.",
        p1Tag1: "29 languages",
        p1Tag2: "8 free engines",
        p2Title: "BREU Mobile Companion (Local Wi-Fi)",
        p2Desc: "Works exclusively on your local Wi-Fi network (LAN — same network as your PC, no external server): scan the QR Code + PIN to use IMs, translator, Local Chat + Follow, parcel radio on phone, Friend Cam, HUDs, and Silent PC Tray mode.",
        p2Tag1: "Local Wi-Fi only (LAN)",
        p2Tag2: "Silent PC Tray",
        p3Title: "Panic Mode (Boss Key)",
        p3Desc: "Inspired by classic MSN Plus!: one global hotkey instantly hides every window, mutes audio, and even removes the tray icon — restoring everything with the same shortcut.",
        p3Tag1: "Global hotkey",
        p3Tag2: "100% discreet"
      },
      security: {
        kicker: "TRANSPARENCY & PRIVACY",
        title: "Your account connects straight to Second Life.",
        s1: "<strong>No middleman servers:</strong> your login connects directly to official Linden Lab servers. We never collect passwords or chat logs.",
        s2: "<strong>Windows DPAPI Vault:</strong> saved accounts are encrypted locally using keys tied exclusively to your Windows user profile.",
        s3: "<strong>Double-consent Friend Cam:</strong> no IP is exchanged and no frame is sent until both sides opt in, encrypted end-to-end with AES-256-GCM in RAM.",
        s4: "<strong>Verified official plugins:</strong> BREU strictly rejects any package without an official ECDSA P-256 digital signature.",
        reqTitle: "System Requirements",
        reqOsLabel: "OS",
        reqDiskLabel: "Size",
        reqSelfContained: "self-contained",
        reqGpuLabel: "Graphics",
        reqGpuVal: "Any PC for chat; OpenGL 3.3+ for 3D",
        reqLangLabel: "Languages",
        smartTitle: "Windows SmartScreen Note (Beta)",
        smartDesc: "Because BREU is a newly launched independent Beta app, Windows Defender may show \"Windows protected your PC\". Simply click <strong>More info</strong> → <strong>Run anyway</strong>.",
        copySha: "Copy",
        copiedSha: "Copied ✓"
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Is BREU free? Do I need an invite code?",
        a1: "Yes, BREU is 100% free and now in Open Beta — no invite code needed. Just download the installer, sign in with your Second Life account, and start chatting.",
        q2: "Do I have to uninstall Firestorm or the official viewer?",
        a2: "Not at all! BREU installs cleanly in your user folder alongside any viewer. Just note Second Life only allows one active login per account at a time.",
        q3: "How do BREU updates work?",
        a3: "BREU automatically checks official GitHub Releases and lets you update in one click while preserving all your settings, chat history, and plugins.",
        q4: "Is there a Linux or macOS version?",
        a4: "During Beta we are 100% focused on Windows 10/11 for rock-solid stability and 3D performance. Native Linux and macOS support is on our post-v1.0 roadmap.",
        q5: "Found a bug or have an idea — how do I reach the creator?",
        a5: "Click the \"Report Bug\" icon right at the top of BREU — it sends a clean, structured Notecard straight to Armani Oller inside Second Life."
      },
      cta: {
        title: "Ready to step into BREU?",
        subtitle: "Download free now, install in seconds, and bring lightweight speed back to Second Life.",
        button: "Download BREU Now"
      },
      footer: {
        disclaimer: "BREU is an independent messenger created by Armani Oller for the Second Life community. Second Life and Linden Lab are registered trademarks of Linden Research, Inc. This project is not affiliated with or endorsed by Linden Research, Inc."
      }
    },

    es: {
      htmlLang: "es",
      mascotAlt: "Mascota oficial de BREU",
      pageTitle: "BREU — Mensajero ligero y moderno para Second Life",
      pageDesc: "BREU es un mensajero ligero, rápido y moderno para Second Life: IM con traducción neuronal, zumbido Nudge con maullido real, 0% GPU en modo chat, Probador 3D, HUDs clicables, Friend Cam P2P cifrada y plugins oficiales firmados.",
      nav: {
        betaTag: "BETA",
        showcase: "Capturas",
        features: "Funciones",
        plugins: "Plugins",
        security: "Seguridad",
        faq: "FAQ",
        download: "Descargar"
      },
      hero: {
        platform: "Windows 10 / 11 (64-bit)",
        free: "100% Gratis",
        title: "El mensajero que Second Life siempre mereció.",
        subtitle: "Chatea con amigos, envía zumbidos con maullido real, explora Destinos de SL sin navegador pesado, prueba outfits en el Probador 3D PBR con luz giratoria 360°, usa tus HUDs y comparte fotos o Friend Cam P2P — con 0% de GPU en modo chat.",
        ctaPrimary: "Descargar BREU para Windows",
        ctaSecondary: "Ver pantallas de la app",
        metaInstaller: "Instalador propio (.exe)",
        metaNoDeps: "Sin dependencias extra",
        metaNotes: "Notas de la versión ↗",
        stageOnline: "En línea en Second Life"
      },
      metrics: {
        gpu: "GPU en modo chat",
        p2p: "Friend Cam P2P",
        langs: "Idiomas nativos",
        plugins: "Plugins firmados"
      },
      showcase: {
        kicker: "INTERFAZ REAL",
        title: "Diseñado para quedarse abierto todo el día.",
        subtitle: "Capturas reales de BREU en el idioma que elijas — diseño oscuro limpio, 100% cuadrado y sin exceso de bordes.",
        tabContacts: "Contactos y Estado",
        tabIm: "IM + Traductor",
        tabNudge: "Zumbido (Nudge)",
        tabLocal: "Chat Local y Land",
        tabPlugins: "Plugins y Móvil",
        tabProfile: "Perfil Integrado",
        tabDestinations: "Destinos SL",
        zoomHint: "Haz clic en la imagen superior para verla en pantalla completa",
        shots: {
          contacts: {
            idx: "01 / 07",
            file: "contacts.png",
            title: "Contactos, 10 estados, música en vivo y multi-cuenta",
            desc: "Fija favoritos, identifica quién usa BREU, escribe tu frase personal con emojis, abre otra cuenta (Alt) con 1 clic y muestra la música de tu PC.",
            bullets: [
              "10 estados estilo MSN + frase personal con emojis a color",
              "Atajo en 1 clic para abrir otra cuenta de SL (Alt) en paralelo",
              "Radio de la land en vivo, reloj SLT y saldo L$ siempre a la vista"
            ]
          },
          im: {
            idx: "02 / 07",
            file: "im.png",
            title: "IM limpio con Traductor, Ctrl+V de fotos, 3D y Friend Cam",
            desc: "Los chats abren ligeros en texto puro con ojito de confirmación de lectura. Pega o arrastra fotos al IM, abre la escena 3D en la misma land o activa Friend Cam P2P.",
            bullets: [
              "Traducción neuronal + Ctrl+V y arrastrar-y-soltar imágenes en el IM",
              "Escena 3D compartida en la misma land incluso con amigos en Firestorm",
              "Friend Cam P2P con doble consentimiento y ojito de lectura"
            ]
          },
          nudge: {
            idx: "03 / 07",
            file: "nudge.png",
            title: "Zumbido clásico (Nudge) con ventana temblando y maullido real",
            desc: "¿Extrañabas el MSN? Pulsa Nudge para llamar la atención de un amigo en BREU: la ventana tiembla en pantalla y suena el maullido real de nuestra mascota.",
            bullets: [
              "Hace temblar la ventana de IM y reproduce el maullido real de BREU",
              "Viaja por canal silencioso de SL sin molestar a quienes usan otros visores",
              "Funciona tanto en escritorio como desde el plugin Mobile Companion"
            ]
          },
          local: {
            idx: "04 / 07",
            file: "local.png",
            title: "Chat Local, Minimapa y Panel de Land (0% GPU)",
            desc: "Sigue el chat de la región y comandos /canal, mira avatares cercanos en el radar, sigue amigos y teletranspórtate a tus landmarks al instante.",
            bullets: [
              "Radar en tiempo real con distancia y menú rápido (IM, Perfil, Seguir, TP)",
              "Reproductor de radio de la land integrado con control de volumen",
              "Cero uso de GPU mientras conversas en el chat local"
            ]
          },
          plugins: {
            idx: "05 / 07",
            file: "plugins.png",
            title: "Plugins Oficiales Firmados + Mobile Companion (Red Local)",
            desc: "Instala solo lo que uses. Descarga módulos oficiales desde el catálogo interno y controla BREU desde tu celular exclusivamente en tu red Wi-Fi local (LAN) con QR + PIN.",
            bullets: [
              "Traductor en Vivo gratis con 8 motores neuronales y 29 idiomas",
              "Mobile Companion solo en red Wi-Fi local (misma red que tu PC) con radio móvil y Bandeja Silenciosa",
              "Modo Pánico (Boss Key) que oculta todo al instante"
            ]
          },
          profile: {
            idx: "06 / 07",
            file: "profile.png",
            title: "Tu Perfil SL completo dentro de la ventana principal",
            desc: "Edita tu Perfil SL, 1ª Vida, Intereses, Grupos y Picks de forma ordenada — incluyendo subida gratuita de foto (L$ 0) o selección directa del inventario.",
            bullets: [
              "Subida gratuita de foto de perfil (L$ 0) o selector del inventario",
              "Contadores de caracteres en tiempo real y guardado directo en SL",
              "Los perfiles de amigos abren en ventanas amplias y centradas"
            ]
          },
          destinations: {
            idx: "07 / 07",
            file: "destinations.png",
            title: "Guía de Destinos de Second Life 100% nativa e instantánea",
            desc: "Explora categorías oficiales de SL, filtra por G/M/A, guarda favoritos, busca en todo el grid por UDP nativo y teletranspórtate en 1 clic — sin navegador pesado.",
            bullets: [
              "Cero Chromium/WebView: carga al instante con caché inteligente en disco y RAM",
              "Búsqueda nativa en todo Second Life y teletransporte pegando cualquier SLURL",
              "Teletransporte en 1 clic abriendo automáticamente el Chat Local de la nueva land"
            ]
          }
        }
      },
      features: {
        kicker: "FUNCIONES PRINCIPALES",
        title: "Todo lo que usas en SL, sin el peso de un visor gigante.",
        f1Title: "Ultraligero (0% GPU en chat)",
        f1Desc: "Mantente en línea en Second Life todo el día mientras trabajas o juegas. El motor OpenGL 3D solo se activa bajo demanda y reduce GPU en poses quietas.",
        f2Title: "Probador 3D PBR, Luz 360° y HUDs",
        f2Desc: "Motor PBR glTF 2.0 con sombras nítidas, cámara suave, ángulo de luz 360°, Foto HD sin HUDs en 1 clic, partículas reales y tus HUDs de SL clicables.",
        f3Title: "Friend Cam P2P Cifrada",
        f3Desc: "Transmite un recorte en vivo de tu avatar a amigos por Internet en P2P con cifrado AES-256-GCM en RAM, doble consentimiento de IP y envío de fotos en el chat.",
        f4Title: "Radio de la Land y Escuchando Ahora",
        f4Desc: "Escucha el stream de audio de la parcela con control de volumen integrado y comparte automáticamente la música que suena en tu PC.",
        f5Title: "Social estilo MSN en SL",
        f5Desc: "Zumbido Nudge con maullido real y ventana temblando, ojito de lectura, 10 estados personalizados, autorespuesta, grupos, TP, pagar L$ y 5 temas en vivo.",
        f6Title: "Destinos SL, Perfil y Multi-Cuenta",
        f6Desc: "Guía nativa de Destinos con búsqueda UDP y TP en 1 clic, perfil SL con foto gratis (L$ 0), Ctrl+V de fotos en IM, abrir otra cuenta (Alt) y updates en 1 clic."
      },
      plugins: {
        kicker: "ECOSISTEMA MODULAR",
        title: "Plugins oficiales firmados. Instala solo lo que necesites.",
        subtitle: "Cero peso extra: descarga módulos en 1 clic dentro de BREU, verificados con firma criptográfica ECDSA P-256.",
        official: "OFICIAL",
        p1Title: "Traductor en Vivo",
        p1Desc: "100% gratis con 8 motores neuronales en 29 idiomas. Control independiente por IM o Chat Público con memoria automática por contacto.",
        p1Tag1: "29 idiomas",
        p1Tag2: "8 motores gratis",
        p2Title: "BREU Mobile Companion (Red Local)",
        p2Desc: "Funciona exclusivamente en tu red Wi-Fi local (LAN — misma red que tu PC, sin servidor externo): escanea el QR + PIN y usa IMs, traductor, Chat Local con Seguir, radio en el celular, Friend Cam, HUDs y Bandeja Silenciosa en PC.",
        p2Tag1: "Solo red Wi-Fi local (LAN)",
        p2Tag2: "Bandeja Silenciosa",
        p3Title: "Modo Pánico (Boss Key)",
        p3Desc: "Inspirado en el clásico MSN Plus!: un atajo global oculta instantáneamente todas las ventanas, silencia el audio y esconde hasta el icono de la bandeja de Windows.",
        p3Tag1: "Atajo global",
        p3Tag2: "100% discreto"
      },
      security: {
        kicker: "TRANSPARENCIA Y PRIVACIDAD",
        title: "Tu cuenta se conecta directo a Second Life.",
        s1: "<strong>Sin servidores intermedios:</strong> tu inicio de sesión va directo a los servidores oficiales de Linden Lab. Nunca recopilamos contraseñas ni chats.",
        s2: "<strong>Bóveda DPAPI de Windows:</strong> las cuentas guardadas se cifran localmente con claves exclusivas de tu usuario de Windows.",
        s3: "<strong>Doble consentimiento en Friend Cam:</strong> no se intercambia ninguna IP ni video hasta que ambos aceptan, con cifrado AES-256-GCM 100% en RAM.",
        s4: "<strong>Plugins oficiales verificados:</strong> BREU rechaza estrictamente cualquier paquete sin firma digital oficial ECDSA P-256.",
        reqTitle: "Requisitos del Sistema",
        reqOsLabel: "Sistema",
        reqDiskLabel: "Tamaño",
        reqSelfContained: "autocontenido",
        reqGpuLabel: "Gráficos",
        reqGpuVal: "Cualquier PC para chat; OpenGL 3.3+ para 3D",
        reqLangLabel: "Idiomas",
        smartTitle: "Aviso de Windows SmartScreen en Beta",
        smartDesc: "Como BREU es un proyecto independiente recién lanzado en Beta, Windows Defender puede mostrar \"Windows protegió su PC\". Solo haz clic en <strong>Más información</strong> → <strong>Ejecutar de todas formas</strong>.",
        copySha: "Copiar",
        copiedSha: "Copiado ✓"
      },
      faq: {
        title: "Preguntas Frecuentes",
        q1: "¿BREU es gratis? ¿Necesita código de invitación?",
        a1: "Sí, BREU es 100% gratuito y está en Beta Abierta — no requiere código de invitación. Solo descarga el instalador, inicia sesión con tu cuenta de Second Life y listo.",
        q2: "¿Tengo que desinstalar Firestorm o el visor oficial?",
        a2: "¡No! BREU se instala en tu carpeta de usuario y convive sin problemas con cualquier otro visor. Solo recuerda que Second Life permite una sesión activa por cuenta a la vez.",
        q3: "¿Cómo funcionan las actualizaciones de BREU?",
        a3: "BREU comprueba automáticamente nuevas versiones en GitHub Releases oficial y actualiza con un clic manteniendo tus ajustes, historial y plugins intactos.",
        q4: "¿Hay versión para Linux o macOS?",
        a4: "Durante la Beta nos enfocamos 100% en Windows 10/11 para máxima estabilidad y rendimiento 3D. El soporte nativo para Linux y macOS está en nuestra hoja de ruta tras la v1.0.",
        q5: "Encontré un error o tengo una sugerencia — ¿cómo contacto al creador?",
        a5: "Dentro de BREU hay un botón \"Reportar Bug\" arriba en la ventana: envía una Notecard organizada directamente a Armani Oller en Second Life."
      },
      cta: {
        title: "¿Listo para entrar a BREU?",
        subtitle: "Descárgalo gratis ahora, instálalo en segundos y devuelve la ligereza a tu Second Life.",
        button: "Descargar BREU Ahora"
      },
      footer: {
        disclaimer: "BREU es un mensajero independiente creado por Armani Oller para la comunidad de Second Life. Second Life y Linden Lab son marcas registradas de Linden Research, Inc. Este proyecto no está afiliado ni respaldado por Linden Research, Inc."
      }
    }
  };

  let currentLang = detectInitialLang();
  let currentShot = "contacts";

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get("lang") || "").toLowerCase().slice(0, 2);
    if (I18N[qLang]) return qLang;
    try {
      const saved = localStorage.getItem("breu_site_lang");
      if (saved && I18N[saved]) return saved;
    } catch {}
    const navs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]);
    for (const raw of navs) {
      const code = String(raw || "").toLowerCase();
      if (code.startsWith("pt")) return "pt";
      if (code.startsWith("es")) return "es";
      if (code.startsWith("en")) return "en";
    }
    return "en";
  }

  function lookup(obj, path) {
    return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
  }

  function getShotPath(lang, file) {
    return `./assets/shots/${lang}/${file}`;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = "en";
    currentLang = lang;
    try { localStorage.setItem("breu_site_lang", lang); } catch {}
    const dict = I18N[lang];
    document.documentElement.lang = dict.htmlLang;
    document.title = dict.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", dict.pageDesc);
    const mascotImg = document.getElementById("heroMascotImg");
    if (mascotImg) mascotImg.alt = dict.mascotAlt;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = lookup(dict, key);
      if (typeof val === "string") {
        if (val.includes("<strong>")) el.innerHTML = val;
        else el.textContent = val;
      }
    });

    renderShot(currentShot);
  }

  function renderShot(shotKey) {
    const dict = I18N[currentLang];
    const shot = dict.showcase.shots[shotKey] || dict.showcase.shots.contacts;
    currentShot = shotKey;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.shot === shotKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const img = document.getElementById("shotImg");
    const badge = document.getElementById("shotBadge");
    const title = document.getElementById("shotTitle");
    const desc = document.getElementById("shotDesc");
    const bullets = document.getElementById("shotBullets");

    if (img) {
      img.src = getShotPath(currentLang, shot.file);
      img.alt = shot.title;
    }
    if (badge) badge.textContent = shot.idx;
    if (title) title.textContent = shot.title;
    if (desc) desc.textContent = shot.desc;
    if (bullets) {
      bullets.innerHTML = "";
      shot.bullets.forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        bullets.appendChild(li);
      });
    }
  }

  function openLightbox() {
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbCap = document.getElementById("lightboxCaption");
    const shot = I18N[currentLang].showcase.shots[currentShot];
    if (!lb || !lbImg || !shot) return;
    lbImg.src = getShotPath(currentLang, shot.file);
    lbImg.alt = shot.title;
    if (lbCap) lbCap.textContent = `BREU — ${shot.title}`;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  async function syncLatestRelease() {
    try {
      const res = await fetch("https://api.github.com/repos/armanioller/BREU-releases/releases/latest", {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return;
      const data = await res.json();
      const tag = data.tag_name || RELEASE_FALLBACK.version;
      const exeAsset = (data.assets || []).find((a) => /\.exe$/i.test(a.name || ""));

      document.querySelectorAll(".js-version-badge").forEach((el) => {
        el.textContent = tag;
      });
      if (exeAsset && exeAsset.browser_download_url) {
        document.querySelectorAll(".js-download-link").forEach((a) => {
          a.setAttribute("href", exeAsset.browser_download_url);
        });
        if (typeof exeAsset.size === "number" && exeAsset.size > 0) {
          const mb = (exeAsset.size / (1024 * 1024)).toFixed(1) + " MB";
          document.querySelectorAll(".js-file-size").forEach((el) => {
            el.textContent = mb;
          });
        }
        if (exeAsset.digest && exeAsset.digest.startsWith("sha256:")) {
          const shaEl = document.getElementById("shaValue");
          if (shaEl) shaEl.textContent = exeAsset.digest.slice("sha256:".length);
        }
      }
    } catch {}
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderShot(btn.dataset.shot));
  });

  const shotTrigger = document.getElementById("shotTrigger");
  if (shotTrigger) {
    shotTrigger.addEventListener("click", openLightbox);
    shotTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox();
      }
    });
  }

  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxBackdrop")?.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  const copyBtn = document.getElementById("copyShaBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const sha = document.getElementById("shaValue")?.textContent?.trim() || "";
      if (!sha) return;
      try {
        await navigator.clipboard.writeText(sha);
        copyBtn.textContent = I18N[currentLang].security.copiedSha;
        setTimeout(() => {
          copyBtn.textContent = I18N[currentLang].security.copySha;
        }, 1800);
      } catch {}
    });
  }

  applyLanguage(currentLang);
  syncLatestRelease();
})();
