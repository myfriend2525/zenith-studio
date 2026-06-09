export interface LocaleData {
  nav: {
    story: string;
    collective: string;
    apps: string;
    workshops: string;
    programs: string;
    inquiries: string;
  };
  hero: {
    title: string;
    description: string;
    cta: string;
  };
  about: {
    tag: string;
    segment1: string;
    segment2: string;
    segment3: string;
    scrollText: string;
    stat1: string;
    stat1Label: string;
    stat2: string;
    stat2Label: string;
    stat3: string;
    stat3Label: string;
  };
  features: {
    tagline: string;
    subline: string;
    creativeCanvas: {
      tag: string;
      title: string;
      tagline: string;
      cta: string;
      deepHero: string;
      deepOverview: string;
    };
    storyboard: {
      title: string;
      tagline: string;
      items: { title: string; desc: string }[];
      deepHero: string;
      deepOverview: string;
    };
    critiques: {
      title: string;
      tagline: string;
      items: { title: string; desc: string }[];
      deepHero: string;
      deepOverview: string;
    };
    immersion: {
      title: string;
      tagline: string;
      items: { title: string; desc: string }[];
      deepHero: string;
      deepOverview: string;
    };
    specTitle: string;
    subsystemTitle: string;
    close: string;
    commission: string;
  };
  appsSection: {
    tag: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    allPlatforms: string;
    pcOnly: string;
    mobileOnly: string;
    noResults: string;
    verifySecure: string;
    checkingThreats: string;
    readyToDownload: string;
    fileSize: string;
    version: string;
    downloads: string;
    verifiedSec: string;
    downloadMediafire: string;
    downloadGdrive: string;
    requestNew: string;
    close: string;
  };
  inquiries: {
    tag: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    tierTitle: string;
    tiers: string[];
    submit: string;
    submitting: string;
    successTitle: string;
    successDesc: string;
    successDismiss: string;
  };
  footer: {
    title: string;
    desc: string;
    rights: string;
    langLabel: string;
  };
}

export const LOCALES: Record<"en" | "es", LocaleData> = {
  en: {
    nav: {
      story: "Our story",
      collective: "About us",
      apps: "Apps",
      workshops: "Benefits",
      programs: "Programs",
      inquiries: "Requests",
    },
    hero: {
      title: "Zenith",
      description: "Zenith is a global platform for mobile and desktop applications, offering secure downloads for Android, iOS, Windows, and Mac, alongside high-quality wallpapers to personalize your devices.",
      cta: "View Applications",
    },
    about: {
      tag: "Visual arts",
      segment1: "Zenith is a platform to download mobile and PC apps. ",
      segment2: "Find games, utilities, ",
      segment3: "design tools, and much more.",
      scrollText: "Over the last few years, Zenith has worked to deliver the best download experience. Our platform offers thousands of mobile and PC apps, along with beautiful wallpapers, all updated and secure for our users.",
      stat1: "2+",
      stat1Label: "Years Active",
      stat2: "10",
      stat2Label: "Apps Today",
      stat3: "100%",
      stat3Label: "Reliable",
    },
    features: {
      tagline: "Free download catalog for your mobile devices and computers.",
      subline: "Designed for free access. Powered by direct links.",
      creativeCanvas: {
        tag: "EDITION",
        title: "Premium Wallpapers",
        tagline: "Bring your screen to life.",
        cta: "Explore the gallery",
        deepHero: "Raw visual elements curated in absolute dark.",
        deepOverview: "A reactive playground where clips are layered with custom blend modes, film grain overlays, and physics-driven playback paths.",
      },
      storyboard: {
        title: "Wide Variety of Applications",
        tagline: "Apps for all devices.",
        items: [
          { title: "Apps for all devices", desc: "Download applications for Android, iOS, Windows, and Mac in one place." },
          { title: "Complete categories", desc: "Find games, utilities, productivity, design, editing, and much more." },
          { title: "Always updated", desc: "New apps and recent versions added constantly." }
        ],
        deepHero: "Access any desktop or mobile app securely.",
        deepOverview: "Our curated software bank spans across multiple platforms, complete with malware-free or verified downloads."
      },
      critiques: {
        title: "Fast & Secure Downloads",
        tagline: "Security verification",
        items: [
          { title: "Security verification", desc: "All applications are reviewed to guarantee virus and malware-free downloads." },
          { title: "Optimized speed", desc: "Download your favorite apps quickly and without interruptions." },
          { title: "Compatible with all devices", desc: "Full support for Android, iOS, Windows, and Mac." }
        ],
        deepHero: "Downloads at maximum speed, 100% free of threats.",
        deepOverview: "Our advanced verification system reviews each package to guarantee malware-free files and routes downloads through fast servers.",
      },
      immersion: {
        title: "Simple & Honest Downloads",
        tagline: "Only MediaFire and Google Drive",
        items: [
          { title: "Only MediaFire and Google Drive", desc: "Direct and reliable links for your downloads." },
          { title: "No link shorteners", desc: "Nothing to complicate the process, everything is direct." },
          { title: "With support ads", desc: "Small ads that help us keep Zenith free and updated." }
        ],
        deepHero: "Direct and transparent downloads.",
        deepOverview: "We strive to offer direct links via trusted hosts like MediaFire and Google Drive, completely free of annoying link shorteners or complex redirects.",
      },
      specTitle: "Technical Specifications",
      subsystemTitle: "Subsystem Nodes Included",
      close: "Close Window",
      commission: "Commission Sandbox",
    },
    appsSection: {
      tag: "CATALOG",
      title: "Download Center",
      subtitle: "Secure direct links to premium PC and mobile utilities. Checked in our virtual lab.",
      searchPlaceholder: "Search apps or games...",
      allCategories: "All Categories",
      allPlatforms: "All Platforms",
      pcOnly: "PC (Windows/Mac)",
      mobileOnly: "Mobile",
      noResults: "No applications match your search. Write a request below to get it added!",
      verifySecure: "Verifying Security",
      checkingThreats: "Analyzing checksum hashes and testing sandbox boundaries...",
      readyToDownload: "Mirror Links Ready",
      fileSize: "File Size",
      version: "Version",
      downloads: "Downloads",
      verifiedSec: "VERIFIED SECURE (0 THREATS)",
      downloadMediafire: "Download with MediaFire",
      downloadGdrive: "Download with Google Drive",
      requestNew: "REQUEST DIFFERENT VERSION / APP",
      close: "CLOSE DISMISS"
    },
    inquiries: {
      tag: "REQUESTS",
      title: "Request an application.",
      subtitle: "Can't find an application? Send us your request and we will evaluate adding it to Zenith in future updates.",
      nameLabel: "Application name",
      namePlaceholder: "e.g. CapCut",
      emailLabel: "version",
      emailPlaceholder: "e.g. 1.26.23.1 or platform (PC/Mobile)",
      messageLabel: "REQUESTED APPLICATION",
      messagePlaceholder: "Indicate the name of the application, its function and any detail that you consider important...",
      tierTitle: "Select a Category",
      tiers: ["Web Browser", "Productivity", "Design & Editing", "Development", "Multimedia", "Games", "Utilities", "Other"],
      submit: "Send Request",
      submitting: "Transmitting request...",
      successTitle: "Request Received",
      successDesc: "Thank you! Your requested application details have been submitted. Our team will review it for future integrations.",
      successDismiss: "DISMISS",
    },
    footer: {
      title: "Zenith Apps",
      desc: "Discover, download, and update applications for your PC.",
      rights: "© 2026 ZENITH APPLICATIONS. APP SHOWCASE. ALL OUTCOMES SECURED.",
      langLabel: "LANGUAGE",
    },
  },
  es: {
    nav: {
      story: "Nuestra historia",
      collective: "Nosotros",
      apps: "Apps",
      workshops: "Beneficios",
      programs: "Programas",
      inquiries: "Solicitudes",
    },
    hero: {
      title: "Zenith",
      description: "Zenith es una plataforma global de aplicaciones para móviles y ordenadores, que ofrece descargas seguras para Android, iOS, Windows y Mac, además de fondos de pantalla de alta calidad para personalizar tus dispositivos.",
      cta: "Ver Aplicaciones",
    },
    about: {
      tag: "Artes visuales",
      segment1: "Zenith es una plataforma para descargar apps de móvil y PC. ",
      segment2: "Encuentra juegos, utilidades, ",
      segment3: "herramientas de diseño y mucho más.",
      scrollText: "Durante los últimos años, Zenith ha trabajado para ofrecer la mejor experiencia de descargas. Nuestra plataforma cuenta con miles de apps para móvil y PC, además de hermosos fondos de pantalla, todo actualizado y seguro para nuestros usuarios.",
      stat1: "2+",
      stat1Label: "Años activo",
      stat2: "10",
      stat2Label: "aplicaciones hoy",
      stat3: "100%",
      stat3Label: "confiable",
    },
    features: {
      tagline: "Catálogo de descargas gratuitas para tus dispositivos móviles y ordenadores.",
      subline: "Diseñado para acceso libre. Impulsado por enlaces directos.",
      creativeCanvas: {
        tag: "EDICIÓN",
        title: "Fondos Premium",
        tagline: "Dale vida a tu pantalla.",
        cta: "Explorar la galería",
        deepHero: "Elementos visuales puros curados en oscuridad absoluta.",
        deepOverview: "Un patio de recreo reactivo donde los clips se superponen con modos de fusión personalizados, capas de grano de película y rutas de reproducción basadas en física.",
      },
      storyboard: {
        title: "Gran Variedad de Aplicaciones",
        tagline: "Apps para todos los dispositivos.",
        items: [
          { title: "Apps para todos los dispositivos", desc: "Descarga aplicaciones para Android, iOS, Windows y Mac en un solo lugar." },
          { title: "Categorías completas", desc: "Encuentra juegos, utilidades, productividad, diseño, edición y mucho más." },
          { title: "Siempre actualizado", desc: "Nuevas aplicaciones y versiones recientes añadidas constantemente." }
        ],
        deepHero: "Accede de forma segura a cualquier app de escritorio o móvil.",
        deepOverview: "Nuestra biblioteca de aplicaciones abarca todas las plataformas populares con descargas seguras y verificadas por Zenith Lab."
      },
      critiques: {
        title: "Descargas Seguras y Rápidas",
        tagline: "Verificación de seguridad",
        items: [
          { title: "Verificación de seguridad", desc: "Todas las aplicaciones son revisadas para garantizar descargas libres de virus y malware." },
          { title: "Velocidad optimizada", desc: "Descarga tus apps favoritas de forma rápida y sin interrupciones." },
          { title: "Compatible con todos los dispositivos", desc: "Soporte completo para Android, iOS, Windows y Mac." }
        ],
        deepHero: "Descargas a máxima velocidad y 100% libres de amenazas.",
        deepOverview: "Nuestro sistema de verificación analiza cada paquete para garantizar archivos libres de malware y distribuye las descargas a través de servidores optimizados de alta velocidad.",
      },
      immersion: {
        title: "Descargas Sencillas y Honestas",
        tagline: "Solo MediaFire y Google Drive",
        items: [
          { title: "Solo MediaFire y Google Drive", desc: "Enlaces directos y confiables para tus descargas." },
          { title: "Sin acortadores", desc: "Nada que complique el proceso, todo directo." },
          { title: "Con anuncios de apoyo", desc: "Pequeños anuncios que nos ayudan a mantener Zenith gratis y actualizada." }
        ],
        deepHero: "Descargas directas y transparentes.",
        deepOverview: "Nos esforzamos por ofrecer enlaces directos a través de servidores confiables como MediaFire y Google Drive, sin molestos acortadores o redirecciones complejas.",
      },
      specTitle: "Especificaciones Técnicas",
      subsystemTitle: "Subsistemas Incluidos",
      close: "Cerrar ventana",
      commission: "Comisionar Sandbox",
    },
    appsSection: {
      tag: "CATÁLOGO",
      title: "Centro de Descargas",
      subtitle: "Descarga apps premium para PC y móvil con enlaces directos y seguros, analizados en nuestro laboratorio virtual.",
      searchPlaceholder: "Buscar apps o juegos...",
      allCategories: "Todas las categorías",
      allPlatforms: "Todas las plataformas",
      pcOnly: "PC (Windows/Mac)",
      mobileOnly: "Móvil",
      noResults: "Ninguna aplicación coincide con tu búsqueda. ¡Envíanos tu solicitud abajo para añadirla!",
      verifySecure: "Verificando Seguridad",
      checkingThreats: "Analizando firmas SHA256 y probando límites del sandbox virtual...",
      readyToDownload: "Enlaces Espejo Listos",
      fileSize: "Tamaño",
      version: "Versión",
      downloads: "Descargas",
      verifiedSec: "VERIFICADO SEGURO (0 AMENAZAS)",
      downloadMediafire: "Descargar por MediaFire",
      downloadGdrive: "Descargar por Google Drive",
      requestNew: "SOLICITAR OTRA VERSIÓN / APP",
      close: "CERRAR VENTANA"
    },
    inquiries: {
      tag: "SOLICITUDES",
      title: "Solicita una aplicación.",
      subtitle: "¿No encuentras una aplicación? Envíanos tu solicitud y evaluaremos añadirla a Valum en futuras actualizaciones.",
      nameLabel: "Nombre de la aplicación",
      namePlaceholder: "ej.Capcup",
      emailLabel: "version",
      emailPlaceholder: "ej.1.26.23.1 o plataforma (PC/Móvil)",
      messageLabel: "APLICACIÓN SOLICITADA",
      messagePlaceholder: "Indica el nombre de la aplicación, su función y cualquier detalle que consideres importante...",
      tierTitle: "Seleccione una Categoría",
      tiers: [
        "Navegador Web",
        "Productividad",
        "Diseño y Edición",
        "Desarrollo",
        "Multimedia",
        "Juegos",
        "Utilidades",
        "Otro"
      ],
      submit: "Enviar Solicitud",
      submitting: "Enviando solicitud...",
      successTitle: "Solicitud Recibida",
      successDesc: "¡Gracias! Tu solicitud ha sido registrada correctamente. Nuestro equipo evaluará añadir la aplicación en una futura actualización.",
      successDismiss: "DESCARTAR",
    },
    footer: {
      title: "Zenith Apps",
      desc: "Descubre, descarga y actualiza aplicaciones para tu PC.",
      rights: "© 2026 ZENITH APLICACIONES. VITRINA DE APPS. TODOS LOS RESULTADOS ASEGURADOS.",
      langLabel: "IDIOMA",
    },
  },
};
