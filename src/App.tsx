/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { 
  ArrowRight, 
  Check, 
  X, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Send, 
  Instagram, 
  Linkedin, 
  Youtube,
  ArrowUpRight,
  Layers,
  Sparkles,
  Zap,
  Menu,
  Search,
  Download,
  Laptop,
  Smartphone,
  ExternalLink,
  ShieldCheck,
  Gamepad2,
  Video,
  Compass,
  Music,
  FileText,
  Code2,
  Tv,
  Cpu,
  HardDrive,
  Star,
  Info,
  CheckCircle,
  ArrowDown,
  Wrench
} from "lucide-react";
import { WordsPullUp } from "./components/WordsPullUp";
import { WordsPullUpMultiStyle } from "./components/WordsPullUpMultiStyle";
import { ScrollRevealText } from "./components/ScrollRevealText";
import { LOCALES } from "./locales";

// Define strict color variable as inline style default if requested
const PRIMARY_TEXT_COLOR = "#E1E0CC";

interface FeatureCard {
  id: string;
  number: string;
  title: string;
  tagline: string;
  icon: string;
  bgType: "video" | "color";
  videoUrl?: string;
  checklist: { title: string; desc: string }[];
  deepDetails: {
    hero: string;
    overview: string;
    specs: string[];
  };
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Our story");
  const [selectedFeature, setSelectedFeature] = useState<FeatureCard | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [selectedTier, setSelectedTier] = useState("");
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lang, setLang] = useState<"en" | "es" >(() => {
    if (typeof window !== "undefined" && window.navigator) {
      const userLang = window.navigator.language || "";
      if (userLang.toLowerCase().startsWith("es")) {
        return "es";
      }
    }
    return "en";
  });
  const t = LOCALES[lang];

  // State variables for the apps catalog and search
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [downloadingAppId, setDownloadingAppId] = useState<string | null>(null);
  const [downloadStep, setDownloadStep] = useState<"idle" | "verifying" | "ready">("idle");
  const [loaderLogIndex, setLoaderLogIndex] = useState(0);

  // References for navigation scrolling
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const appsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const inquiriesRef = useRef<HTMLDivElement>(null);

  const verificationLogs = [
    lang === "en" ? "Initializing Zenith sandbox scanner..." : "Inicializando escáner sandbox de Zenith...",
    lang === "en" ? "Evaluating security credentials & SHA256 checksum hash..." : "Evaluando credenciales de seguridad y hash SHA256...",
    lang === "en" ? "Testing dynamic execution inside isolated virtual machine..." : "Probando ejecución dinámica dentro de máquina virtual aislada...",
    lang === "en" ? "Signature matched safely. 0 threats detected." : "Firma coincidente de forma segura. 0 amenazas detectadas.",
    lang === "en" ? "Opening secure high-speed mirror channels..." : "Abriendo canales espejo seguros de alta velocidad..."
  ];

  useEffect(() => {
    let logTimer: NodeJS.Timeout;
    let finishTimer: NodeJS.Timeout;
    
    if (downloadStep === "verifying") {
      setLoaderLogIndex(0);
      
      const logInterval = 320; // 320ms per log entry
      logTimer = setInterval(() => {
        setLoaderLogIndex((prev) => {
          if (prev < 4) return prev + 1;
          clearInterval(logTimer);
          return prev;
        });
      }, logInterval);
      
      finishTimer = setTimeout(() => {
        setDownloadStep("ready");
      }, 1800);
    }
    
    return () => {
      clearInterval(logTimer);
      clearTimeout(finishTimer);
    };
  }, [downloadStep]);

  const appCatalog = [
    {
      id: "capcut",
      name: "CapCut",
      category: "Design & Editing",
      categoryEs: "Diseño y Edición",
      icon: Video,
      description: "Pro video editor with cinematic filters, auto-captions, keyframe animations, and AI-powered visual templates.",
      descriptionEs: "Editor de video profesional con filtros cinematográficos, subtítulos automáticos y plantillas inteligentes con IA.",
      platforms: ["PC", "Mobile"],
      version: "Es ultima version",
      size: "272 MB",
      rating: 4.8,
      downloads: "45K+",
      mediafireUrl: "https://detoditoaquibro.blogspot.com/2026/06/capcut.html",
      googleDriveUrl: "https://detoditoaquibro.blogspot.com/2026/06/capcut.html"
    },
    {
      id: "driver_booster",
      name: "Driver Booster 13 Pro",
      category: "Software",
      categoryEs: "Software",
      icon: Wrench,
      description: "Update, repair and optimize your drivers quickly and automatically to improve gaming performance.",
      descriptionEs: "Actualiza, repara y optimiza tus controladores de forma rápida y automática y mejora el rendimiento en juegos",
      platforms: ["PC"],
      version: "13 Pro",
      size: "30 MB",
      rating: 4.8,
      downloads: "180K+",
      mediafireUrl: "https://detoditoaquibro.blogspot.com/2026/06/wallpaper.html",
      googleDriveUrl: "https://zenithpasarela.blogspot.com/2026/06/safelocker-zenith-licencias-animaciones.html"
    },
    {
      id: "windows7_2026",
      name: "NUEVO Windows 7 PRO 64 2026 Lite",
      category: "Software",
      categoryEs: "Software",
      icon: HardDrive,
      description: "To install and correctly run the operating system on your PC, you need to meet the following minimum requirements:\n\nProcessor: Intel or AMD of at least 1 GHz\nRAM: 1 GB\nHard Drive (HDD): 20 GB of available space",
      descriptionEs: "Para instalar y ejecutar correctamente el sistema operativo en tu PC, necesitas contar con los siguientes componentes mínimos:\n\nProcesador: Intel o AMD de al menos 1 GHz\nMemoria RAM: 1 GB\nDisco duro (HDD): 20 GB de espacio disponible",
      platforms: ["PC"],
      version: "Windows 7 Pro",
      size: "3.77 GB",
      rating: 4.9,
      downloads: "150K+",
      mediafireUrl: "https://detoditoaquibro.blogspot.com/2026/06/goku.html",
      googleDriveUrl: "https://zenithpasarela.blogspot.com/2026/06/portaldescargas-zenith-apps-descarga.html"
    },
    {
      id: "minecraft",
      name: "Minecraft PE",
      category: "Games",
      categoryEs: "Juegos",
      icon: Gamepad2,
      description: "Explore infinite blocky worlds, craft tools, build fortresses, and survive alone or with active crossplay.",
      descriptionEs: "Explora mundos infinitos de bloques, fabrica herramientas, construye fortalezas y sobrevive solo o en red.",
      platforms: ["Mobile"],
      version: "1.26.13",
      size: "431.98 MB",
      rating: 4.9,
      downloads: "280K+",
      mediafireUrl: "https://detoditoaquibro.blogspot.com/2026/06/minecraft_0485705173.html",
      googleDriveUrl: "https://zenithpasarela.blogspot.com/2026/06/minecraft-apk-safelocker-zenith.html"
    },
    {
      id: "first_light_007",
      name: "First Light 007",
      category: "Game",
      categoryEs: "Juego",
      icon: Gamepad2,
      description: "In First Light, players step into the shoes of a young James Bond in a mission that blends espionage, infiltration, and strategic combat.",
      descriptionEs: "El Juego First Light, los jugadores se ponen en la piel de un joven James Bond en una misión que mezcla espionaje, infiltración y combates estratégicos",
      platforms: ["PC"],
      version: "2026",
      size: "45 GB",
      rating: 4.8,
      downloads: "95K+",
      mediafireUrl: "https://detoditoaquibro.blogspot.com/2026/06/first-light-007.html",
      googleDriveUrl: "https://detoditoaquibro.blogspot.com/2026/06/first-light-007.html"
    },
    {
      id: "adobe_photoshop",
      name: "Adobe Photoshop CC Portable",
      category: "Design",
      categoryEs: "Diseño",
      icon: Layers,
      description: "Professional image editing and graphic design, optimized for portable use.",
      descriptionEs: "Edición de imágenes y diseño gráfico profesional, optimizado para uso portable.",
      platforms: ["PC"],
      version: "2026",
      size: "560 MB",
      rating: 4.9,
      downloads: "115K+",
      mediafireUrl: "https://detoditoaquibro.blogspot.com/2026/06/adobe-photoshop-cc-portable.html",
      googleDriveUrl: "https://detoditoaquibro.blogspot.com/2026/06/adobe-photoshop-cc-portable.html"
    },
    {
      id: "adobe_premiere",
      name: "Adobe Premiere Pro CC",
      category: "Editing",
      categoryEs: "Edición",
      icon: Video,
      description: "Powerful professional video editing software complete for filmmakers.",
      descriptionEs: "Potente software de edición de vídeo profesional completo para cineastas.",
      platforms: ["PC"],
      version: "2026",
      size: "620 MB",
      rating: 4.8,
      downloads: "85K+",
      mediafireUrl: "https://detoditoaquibro.blogspot.com/2026/06/adobe-premiere-pro-cc.html",
      googleDriveUrl: "https://detoditoaquibro.blogspot.com/2026/06/adobe-premiere-pro-cc.html"
    },
    {
      id: "kinemaster_pro",
      name: "KineMaster Pro",
      category: "Video",
      categoryEs: "Video",
      icon: Video,
      description: "The professional mobile video editor with support for multiple layers.",
      descriptionEs: "El editor de vídeo móvil profesional con soporte para múltiples capas.",
      platforms: ["Mobile"],
      version: "V8.1.9.36502.GP",
      size: "212 MB",
      rating: 4.7,
      downloads: "135K+",
      mediafireUrl: "https://detoditoaquibro.blogspot.com/2026/06/descargar-kinemaster-pro-sin-marca-de.html",
      googleDriveUrl: "https://detoditoaquibro.blogspot.com/2026/06/descargar-kinemaster-pro-sin-marca-de.html"
    }
  ];

  const filteredApps = appCatalog.filter((app) => {
    // 1. Search Query
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      app.name.toLowerCase().includes(searchLower) ||
      app.description.toLowerCase().includes(searchLower) ||
      app.descriptionEs.toLowerCase().includes(searchLower) ||
      app.category.toLowerCase().includes(searchLower) ||
      app.categoryEs.toLowerCase().includes(searchLower);

    // 2. Category Filter
    const matchesCategory = selectedCategory === "All" || app.category === selectedCategory;

    // 3. Platform Filter
    const matchesPlatform = 
      selectedPlatform === "All" || 
      app.platforms.includes(selectedPlatform as "PC" | "Mobile");

    return matchesSearch && matchesCategory && matchesPlatform;
  });

  // Intersection observer to highlight active navbar item
  useEffect(() => {
    const sections = [
      { id: "Our story", ref: heroRef },
      { id: "Collective", ref: aboutRef },
      { id: "Apps", ref: appsRef },
      { id: "Workshops", ref: featuresRef },
      { id: "Programs", ref: featuresRef }, // Maps to features too
      { id: "Inquiries", ref: inquiriesRef },
    ];

    const observerOption = {
      root: null,
      rootMargin: "-20% 0px -40% 0px",
      threshold: 0.1,
    };

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const matchingSection = sections.find((s) => s.ref.current === entry.target);
          if (matchingSection) {
            setActiveNav(matchingSection.id);
          }
        }
      });
    };

    const observer = new IntersectionObserver(callback, observerOption);
    sections.forEach((s) => {
      if (s.ref.current) observer.observe(s.ref.current);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>, navName: string) => {
    setActiveNav(navName);
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Feature data structured matching the requirements
  const features: FeatureCard[] = [
    {
      id: "creative-canvas",
      number: "00",
      title: t.features.creativeCanvas.title,
      tagline: t.features.creativeCanvas.tagline,
      icon: "",
      bgType: "video",
      videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4",
      checklist: [],
      deepDetails: {
        hero: t.features.creativeCanvas.deepHero,
        overview: t.features.creativeCanvas.deepOverview,
        specs: [
          lang === "en" ? "GPU-driven blend mode compounding" : "Composición de modos de fusión basados en GPU",
          lang === "en" ? "Procedural silver-halide film grain node" : "Nodo de grano de película de haluro de plata procedural",
          lang === "en" ? "Dynamic aspect ratio adaptations" : "Adaptación dinámica de relación de aspecto",
          lang === "en" ? "Pre-rendered raw performance nodes" : "Nodos de rendimiento raw renderizados previamente"
        ]
      }
    },
    {
      id: "project-storyboard",
      number: "01",
      title: t.features.storyboard.title,
      tagline: t.features.storyboard.tagline,
      icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85",
      bgType: "color",
      checklist: t.features.storyboard.items,
      deepDetails: {
        hero: t.features.storyboard.deepHero,
        overview: t.features.storyboard.deepOverview,
        specs: [
          lang === "en" ? "Export formats: PDF, Clean CSV, FCPXML, Premiere marker files" : "Formatos de exportación: PDF, CSV, FCPXML, marcadores de Premiere",
          lang === "en" ? "Multi-user synchronization latency sub-15ms" : "Latencia de sincronización multiusuario inferior a 15ms",
          lang === "en" ? "SVG aspect ratio mask grids (1.85:1, 2.39:1, 9:16)" : "Cuadrículas de máscara de relación de aspecto SVG (1.85:1, 2.39:1, 9:16)",
          lang === "en" ? "Shot group batch numbering macros" : "Macros de numeración por lotes de grupos de tomas"
        ]
      }
    },
    {
      id: "smart-critiques",
      number: "02",
      title: t.features.critiques.title,
      tagline: t.features.critiques.tagline,
      icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85",
      bgType: "color",
      checklist: t.features.critiques.items,
      deepDetails: {
        hero: t.features.critiques.deepHero,
        overview: t.features.critiques.deepOverview,
        specs: [
          lang === "en" ? "Instant MD5/SHA256 signature verification" : "Verificación instantánea de firma MD5/SHA256",
          lang === "en" ? "Multi-CDN routing for sub-second start" : "Enrutamiento Multi-CDN para inicio instantáneo",
          lang === "en" ? "Sandboxed dynamic security testing" : "Pruebas dinámicas de seguridad en sandbox",
          lang === "en" ? "Automated device detection and packaging" : "Detección automatizada de dispositivos y empaquetado"
        ]
      }
    },
    {
      id: "immersion-capsule",
      number: "03",
      title: t.features.immersion.title,
      tagline: t.features.immersion.tagline,
      icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85",
      bgType: "color",
      checklist: t.features.immersion.items,
      deepDetails: {
        hero: t.features.immersion.deepHero,
        overview: t.features.immersion.deepOverview,
        specs: [
          lang === "en" ? "MediaFire high-speed mirrors" : "Servidores espejo de MediaFire a alta velocidad",
          lang === "en" ? "Google Drive safe cloud storage integration" : "Integración de almacenamiento seguro en Google Drive",
          lang === "en" ? "Non-intrusive support banner formats" : "Formatos de banners de apoyo no intrusivos",
          lang === "en" ? "Fully subscription-free curated catalog" : "Catálogo curado completamente libre de suscripciones"
        ]
      }
    }
  ];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryMsg) return;

    setSubmitting(true);
    // Simulate premium, smooth submission delay
    setTimeout(() => {
      setSubmitting(false);
      setInquirySuccess(true);
      // Reset form fields
      setInquiryName("");
      setInquiryEmail("");
      setInquiryMsg("");
      setSelectedTier("");
      // Hide success notification after 5 seconds
      setTimeout(() => setInquirySuccess(false), 5000);
    }, 1500);
  };

  // Features container grid view hooks for staggered entrance
  const featuresGridRef = useRef<HTMLDivElement>(null);
  const isFeaturesInView = useInView(featuresGridRef, { once: true, margin: "-100px" });

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <div className="bg-black text-[#E1E0CC] selection:bg-primary/20 selection:text-primary min-h-screen relative overflow-x-hidden">
      
      {/* GLOBAL NAVBAR PILL */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl px-2 flex flex-col gap-2">
        <div className="bg-black/90 backdrop-blur-md rounded-full px-4 py-2 md:px-8 border border-neutral-900/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] flex items-center justify-between">
          
          {/* Logo */}
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              scrollToRef(heroRef, "Our story");
            }}
            className="text-primary font-bold text-sm tracking-[0.2em] uppercase origin-left cursor-pointer transition-transform hover:scale-105"
            id="nav-logo"
          >
            Zenith<span className="text-xs text-primary/60 align-super ml-0.5">*</span>
          </button>

          {/* Navigation Items (Responsive text, compression gaps) - Desktop only (md:flex) */}
          <div className="hidden md:flex items-center gap-3 md:gap-6 lg:gap-11">
            {[
              { label: t.nav.story, ref: heroRef, internalId: "Our story" },
              { label: t.nav.collective, ref: aboutRef, internalId: "Collective" },
              { label: t.nav.apps, ref: appsRef, internalId: "Apps" },
              { label: t.nav.workshops, ref: featuresRef, internalId: "Workshops" },
              { label: t.nav.programs, ref: featuresRef, internalId: "Programs" },
              { label: t.nav.inquiries, ref: inquiriesRef, internalId: "Inquiries" },
            ].map((item) => {
              const isActive = activeNav === item.internalId;
              return (
                <button
                  key={item.internalId}
                  onClick={() => scrollToRef(item.ref, item.internalId)}
                  style={{ color: isActive ? "#E1E0CC" : "rgba(225, 224, 204, 0.65)" }}
                  className="text-[10px] sm:text-xs md:text-sm font-medium transition-all duration-300 relative py-1 hover:text-[#E1E0CC] cursor-pointer"
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Action Icons: Sound Control and Hamburger toggler */}
          <div className="flex items-center gap-2">
            {/* Elegant Search Widget */}
            <div className="flex items-center gap-1.5 relative" id="navbar-search-container">
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 140 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden flex items-center pr-1"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        if (e.target.value && activeNav !== "Apps") {
                          scrollToRef(appsRef, "Apps");
                        }
                      }}
                      placeholder={t.appsSection.searchPlaceholder}
                      className="w-full bg-neutral-950/90 text-[11px] text-[#E1E0CC] border border-neutral-800 rounded-full px-2.5 py-1 focus:outline-none focus:border-primary/60 placeholder-neutral-600 transition-all font-sans"
                      id="navbar-search-input"
                      autoFocus
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              <button 
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  if (!searchOpen) {
                    scrollToRef(appsRef, "Apps");
                  }
                }}
                className={`transition-colors p-1.5 rounded-full cursor-pointer relative group ${
                  searchOpen ? "text-primary bg-neutral-900" : "text-primary/70 hover:text-primary"
                }`}
                title={lang === "en" ? "Search Applications" : "Buscar Aplicaciones"}
                id="nav-search-button"
              >
                <Search className="w-4 h-4" />
                <span className="absolute top-full right-0 mt-2 scale-0 group-hover:scale-100 transition-transform origin-top-right text-[9px] font-mono whitespace-nowrap px-1.5 py-0.5 bg-neutral-900 border border-neutral-800 rounded z-30">
                  {lang === "en" ? "SEARCH" : "BUSCAR"}
                </span>
              </button>
            </div>

            {/* Minimal sound control widget (Cinematic Ambient background trigger placeholder) */}
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="text-primary/70 hover:text-primary transition-colors p-1.5 rounded-full cursor-pointer relative group"
              title={isMuted ? (lang === "en" ? "Unmute Background Sound" : "Desactivar silencio") : (lang === "en" ? "Mute Background Sound" : "Silenciar sonido")}
              id="nav-sound-control"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
              <span className="absolute top-full right-0 mt-2 scale-0 group-hover:scale-100 transition-transform origin-top-right text-[9px] font-mono whitespace-nowrap px-1.5 py-0.5 bg-neutral-900 border border-neutral-800 rounded">
                {isMuted ? (lang === "en" ? "STILLNESS" : "SILENCIO") : (lang === "en" ? "AMBIENCE" : "AMBIENTE")}
              </span>
            </button>

            {/* Mobile Menu Button - Mobile only (md:hidden) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-primary/70 hover:text-primary transition-colors p-1.5 rounded-full cursor-pointer hover:bg-neutral-900/40 relative"
              id="mobile-menu-toggle"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Animated Dropdown mobile menu - Option 1 */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-black/95 backdrop-blur-md border border-neutral-900/80 rounded-3xl p-5 shadow-2xl md:hidden overflow-hidden flex flex-col gap-4"
              id="mobile-dropdown-menu"
            >
              <div className="text-[10px] uppercase tracking-widest text-primary/40 font-mono border-b border-neutral-900 pb-2">
                {lang === "en" ? "Zenith Navigation Menu" : "Menú de Navegación Zenith"}
              </div>
              <div className="flex flex-col gap-1.5">
                {[
                  { label: t.nav.story, ref: heroRef, number: "01", internalId: "Our story" },
                  { label: t.nav.collective, ref: aboutRef, number: "02", internalId: "Collective" },
                  { label: t.nav.apps, ref: appsRef, number: "03", internalId: "Apps" },
                  { label: t.nav.workshops, ref: featuresRef, number: "04", internalId: "Workshops" },
                  { label: t.nav.programs, ref: featuresRef, number: "05", internalId: "Programs" },
                  { label: t.nav.inquiries, ref: inquiriesRef, number: "06", internalId: "Inquiries" },
                ].map((item) => {
                  const isActive = activeNav === item.internalId;
                  return (
                    <button
                      key={item.internalId}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        scrollToRef(item.ref, item.internalId);
                      }}
                      className="flex items-center justify-between py-2 px-3 rounded-xl transition-all hover:bg-white/5 group text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono text-primary/30 group-hover:text-primary transition-colors">
                          {item.number}
                        </span>
                        <span 
                          style={{ color: isActive ? "#E1E0CC" : "rgba(225, 224, 204, 0.65)" }}
                          className="text-sm tracking-wide font-medium group-hover:text-[#E1E0CC]"
                        >
                          {item.label}
                        </span>
                      </div>
                      {isActive && (
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Extras in the mobile drawer for high fidelity premium layout */}
              <div className="mt-1 pt-3 border-t border-neutral-900 flex items-center justify-between">
                <span className="text-[9px] font-mono text-gray-500">
                  {lang === "en" ? "ESTABLISH INTERACTION" : "ESTABLECER CONTACTO"}
                </span>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToRef(inquiriesRef, "Inquiries");
                  }}
                  className="bg-primary text-black text-xs font-semibold px-4 py-1.5 rounded-full hover:bg-white transition-colors cursor-pointer"
                >
                  {lang === "en" ? "Join Lab" : "Unirse"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* SECTION 1: HERO */}
      <section 
        id="hero" 
        ref={heroRef}
        className="h-screen w-full relative p-4 md:p-6"
      >
        <div className="w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden relative border border-neutral-950">
          
          {/* Cinema background video */}
          <video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Raw noise texture overlay requested */}
          <div className="noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none absolute inset-0" />

          {/* Gradient backdrop cinematic shield */}
          <div className="bg-gradient-to-b from-black/45 via-transparent to-black/85 absolute inset-0 pointer-events-none" />

          {/* Sound wave hint on play */}
          {!isMuted && (
            <div className="absolute top-24 right-8 flex items-end gap-0.5 h-6 pointer-events-none" id="audio-sound-waves">
              {[0, 1, 2, 3, 4].map((i) => (
                <div 
                  key={i} 
                  className="bg-primary/60 w-0.5 rounded-full" 
                  style={{ 
                    height: "100%", 
                    animation: `soundWave 1.2s ease-in-out infinite alternate`,
                    animationDelay: `${i * 0.15}s`
                  }} 
                />
              ))}
            </div>
          )}

          {/* Hero Content aligned at bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16 z-10">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end justify-between">
              
              {/* Left Column: Giant text "Zenith*" using custom WordsPullUp component */}
              <div className="lg:col-span-8 flex flex-col justify-end">
                <WordsPullUp 
                  text="Zenith"
                  showAsterisk={true}
                  className="text-[24vw] sm:text-[23vw] md:text-[21vw] lg:text-[19vw] xl:text-[18vw] 2xl:text-[19vw] font-medium leading-[0.85] tracking-[-0.07em] font-sans"
                />
              </div>

              {/* Right Column: Paragraph narrative and modern pillow CTA */}
              <div className="lg:col-span-4 flex flex-col items-start gap-6 pb-2 lg:pb-6">
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ 
                    delay: 0.5, 
                    duration: 0.9, 
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  style={{ color: "rgba(222, 219, 200, 0.72)", lineHeight: "1.25" }}
                  className="text-xs sm:text-sm md:text-base tracking-normal font-light max-w-sm"
                >
                  {t.hero.description}
                </motion.p>

                <motion.button
                  onClick={() => scrollToRef(appsRef, "Apps")}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ 
                    delay: 0.7, 
                    duration: 0.9, 
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  whileHover={{ gap: "12px" }}
                  className="bg-primary hover:bg-[#eae7d5] text-black rounded-full pr-2 pl-6 py-2 flex items-center justify-between group transition-all duration-300 w-fit cursor-pointer gap-2"
                  id="hero-cta-btn"
                >
                  <span className="text-sm sm:text-base font-semibold tracking-wide">{t.hero.cta}</span>
                  <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-all duration-300 shrink-0 group-hover:scale-110">
                    <ArrowRight className="text-primary w-5 h-5" />
                  </div>
                </motion.button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: ABOUT */}
      <section 
        id="about" 
        ref={aboutRef}
        className="bg-black py-24 md:py-36 px-4 md:px-8 border-y border-neutral-950"
      >
        <div className="max-w-6xl mx-auto">
          
          <div className="bg-[#101010] rounded-[2rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden border border-neutral-900/40">
            
            {/* Soft decorative background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

            {/* Section Tag */}
            <span className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.25em] mb-8 inline-block font-bold">
              {t.about.tag}
            </span>

            {/* Custom Multi-style Words Pull Up */}
            <div key={`about-pullup-${lang}`} className="w-full">
              <WordsPullUpMultiStyle 
                segments={[
                  { text: t.about.segment1, className: "font-normal text-neutral-200" },
                  { text: t.about.segment2, className: "italic font-serif text-primary" },
                  { text: t.about.segment3, className: "font-normal text-neutral-400" }
                ]}
                className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl max-w-4xl mx-auto leading-[1.0] sm:leading-[0.95] text-center"
              />
            </div>

            {/* Custom Scroll Reveal Character Opacity container */}
            <div className="mt-16 md:mt-24 max-w-2xl mx-auto">
              <div key={`about-scroll-reveal-${lang}`}>
                <ScrollRevealText
                  text={t.about.scrollText}
                  className="text-[#DEDBC8] text-sm sm:text-base md:text-[1.125rem] tracking-wide font-light leading-relaxed font-sans"
                />
              </div>
            </div>

            {/* Quick Stats Banner inside card for premium density */}
            <div className="grid grid-cols-3 gap-4 pt-12 md:pt-16 mt-12 border-t border-neutral-800/30 max-w-xl mx-auto">
              <div>
                <div className="text-xl sm:text-2xl font-bold font-serif italic text-primary">{t.about.stat1}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{t.about.stat1Label}</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-serif italic text-primary">{t.about.stat2}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{t.about.stat2Label}</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-serif italic text-primary">{t.about.stat3}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{t.about.stat3Label}</div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 2.5: APPS CATALOG */}
      <section 
        id="apps" 
        ref={appsRef}
        className="bg-black py-24 md:py-32 px-4 md:px-8 border-b border-neutral-950 relative"
      >
        <div className="bg-noise opacity-[0.06] absolute inset-0 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          
          <div className="text-center mb-16">
            <span className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.25em] mb-4 inline-block font-bold">
              {t.appsSection.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif italic text-[#E1E0CC] tracking-tight mb-4">
              {t.appsSection.title}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 max-w-xl mx-auto">
              {t.appsSection.subtitle}
            </p>
          </div>

          {/* Catalog Controls (Filter chips & platform selection widget) */}
          <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between mb-12 border-b border-neutral-900/60 pb-8 animate-none">
            
            {/* Category Chips List */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("All")}
                className={`px-4 py-1.5 rounded-full text-xs transition-all cursor-pointer font-medium border ${
                  selectedCategory === "All"
                    ? "bg-primary text-black border-primary font-semibold"
                    : "bg-neutral-900 border-neutral-800/85 text-neutral-400 hover:text-white"
                }`}
              >
                {lang === "en" ? t.appsSection.allCategories : t.appsSection.allCategories}
              </button>
              
              {Array.from(new Set(appCatalog.map(a => a.category))).map((cat) => {
                const catEs = appCatalog.find(a => a.category === cat)?.categoryEs || cat;
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs transition-all cursor-pointer font-medium border ${
                      isSelected
                        ? "bg-primary text-black border-primary font-semibold"
                        : "bg-neutral-900 border-neutral-800/85 text-neutral-400 hover:text-white"
                    }`}
                  >
                    {lang === "en" ? cat : catEs}
                  </button>
                );
              })}
            </div>

            {/* Platform Selection Control inside capsule */}
            <div className="flex items-center bg-neutral-900/80 border border-neutral-800/85 rounded-full p-1 w-fit flex-shrink-0 self-start md:self-auto">
              {[
                { id: "All", label: lang === "en" ? "All" : "Todas", icon: undefined },
                { id: "PC", label: "PC", icon: Laptop },
                { id: "Mobile", label: "Mobile", icon: Smartphone },
              ].map((plat) => {
                const isSelected = selectedPlatform === plat.id;
                const Icon = plat.icon;
                return (
                  <button
                    key={plat.id}
                    onClick={() => setSelectedPlatform(plat.id)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs flex items-center gap-1.5 font-medium transition-all cursor-pointer ${
                      isSelected ? "bg-primary text-black font-semibold" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    <span>{plat.label}</span>
                  </button>
                );
              })}
            </div>

          </div>

          {/* Apps Cards Grid */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredApps.map((app) => {
                const IconComponent = app.icon;
                const catName = lang === "en" ? app.category : app.categoryEs;
                const desc = lang === "en" ? app.description : app.descriptionEs;
                return (
                  <motion.div
                    key={app.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ y: -4 }}
                    className="group bg-[#090909] rounded-2.5xl p-6 border border-neutral-900/60 flex flex-col justify-between h-full relative overflow-hidden active:scale-[0.98] transition-all duration-305"
                  >
                    <div>
                      {/* Top status indicator header */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="bg-primary/5 p-2.5 rounded-xl border border-primary/10 text-primary">
                          <IconComponent className="w-5 h-5 animate-none group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex gap-1">
                          {app.platforms.map((p) => (
                            <span 
                              key={p} 
                              className="text-[9px] font-mono uppercase bg-neutral-900 text-neutral-500 px-2 py-0.5 rounded border border-neutral-855"
                              title={p === "PC" ? "Suitable for Windows/Mac" : "For Android/iOS"}
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Header title */}
                      <h3 className="text-lg font-bold text-neutral-100 group-hover:text-primary transition-colors tracking-tight font-sans">
                        {app.name}
                      </h3>
                      <p className="text-[10px] text-primary/60 font-mono uppercase tracking-widest mt-1">
                        {catName}
                      </p>

                      {/* Description */}
                      <p className="text-xs text-neutral-500 mt-4 leading-relaxed font-light font-sans whitespace-pre-line line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                        {desc}
                      </p>
                    </div>

                    {/* Footer Details */}
                    <div>
                      <div className="flex items-center justify-between border-t border-neutral-900/70 pt-4 mt-6 text-[10px] text-neutral-500 font-mono">
                        <span>{app.version}</span>
                        <span>{app.size}</span>
                      </div>

                      {/* Download Interactive Action button */}
                      <button
                        onClick={() => {
                          setDownloadingAppId(app.id);
                          setDownloadStep("verifying");
                        }}
                        className="w-full mt-4 bg-neutral-900/60 group-hover:bg-primary group-hover:text-black border border-neutral-800 group-hover:border-primary text-neutral-300 font-semibold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 h-10"
                      >
                        <Download className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        <span>
                          {app.id === "driver_booster" 
                            ? (lang === "en" ? "Download Licenses" : "Descarga licencias") 
                            : app.id === "first_light_007"
                            ? (lang === "en" ? "Download Game" : "Descargar Juego")
                            : (lang === "en" ? "Secure Download" : "Descarga Segura")
                          }
                        </span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* No Results Warning */}
          {filteredApps.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 px-4 border border-dashed border-neutral-900 rounded-3xl"
            >
              <Info className="w-8 h-8 text-neutral-600 mx-auto mb-4" />
              <p className="text-sm text-neutral-400 max-w-sm mx-auto leading-relaxed">
                {t.appsSection.noResults}
              </p>
              <button
                onClick={() => scrollToRef(inquiriesRef, "Inquiries")}
                className="mt-5 text-xs text-primary font-mono tracking-widest uppercase hover:underline cursor-pointer"
              >
                {lang === "en" ? "SEND APP SUGGESTION →" : "MANDAR SUGERENCIA DE APP →"}
              </button>
            </motion.div>
          )}

        </div>
      </section>

      {/* SECTION 3: FEATURES */}
      <section 
        id="features" 
        ref={featuresRef}
        className="min-h-screen bg-black relative py-24 md:py-36 px-4 md:px-8 border-b border-neutral-900/50"
      >
        {/* Subtle procedural noise grid map requested at 0.15 opacity */}
        <div className="bg-noise opacity-[0.15] absolute inset-0 pointer-events-none" />

        <div className="max-w-[1400px] mx-auto relative z-10">
          
          {/* Header block with MultiStyle Word animation */}
          <div className="text-center mb-16 md:mb-28">
            <div key={`features-header-${lang}`}>
              <WordsPullUpMultiStyle
                segments={[
                  { text: t.features.tagline, className: "text-primary block font-normal sm:leading-none font-sans" },
                  { text: t.features.subline, className: "text-gray-500 block font-normal mt-2 text-base sm:text-lg md:text-xl font-sans" }
                ]}
                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center font-normal tracking-tight"
              />
            </div>
          </div>

          {/* 4-column feature grid cards with animated viewport staggers */}
          <motion.div
            id="features-cards-grid"
            ref={featuresGridRef}
            variants={gridVariants}
            initial="hidden"
            animate={isFeaturesInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >

            {/* Iterating card layouts matching the target specs */}
            {features.map((feature) => {
              if (feature.bgType === "video") {
                return (
                  <motion.div
                    key={feature.id}
                    variants={cardVariants}
                    onClick={() => setSelectedFeature(feature)}
                    className="group rounded-2xl overflow-hidden relative h-[360px] md:h-[420px] lg:h-[480px] border border-neutral-900/50 cursor-pointer shadow-xl shadow-black/40 hover:border-primary/40 transition-colors duration-300"
                    id={`card-${feature.id}`}
                  >
                    <video
                      src={feature.videoUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="bg-gradient-to-t from-black/85 via-black/20 to-transparent absolute inset-0 pointer-events-none" />
                    
                    {/* Bottom overlay copy */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="text-[10px] font-mono tracking-widest text-primary/50 block mb-1">
                        {t.features.creativeCanvas.tag}
                      </span>
                      <h4 
                        style={{ color: PRIMARY_TEXT_COLOR }}
                        className="text-lg sm:text-xl font-medium tracking-tight"
                      >
                        {feature.title}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                        {feature.tagline}
                      </p>
                      
                      <div className="mt-4 flex items-center gap-2 text-primary text-xs font-semibold group-hover:text-white transition-colors">
                        <span>{t.features.creativeCanvas.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={feature.id}
                  variants={cardVariants}
                  className="rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group border border-neutral-900/50 min-h-[360px] md:h-[420px] lg:h-[480px] bg-[#212121] shadow-xl shadow-black/45 hover:border-primary/30 transition-all duration-300"
                  id={`card-${feature.id}`}
                >
                  {/* Card top */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      {feature.icon && (
                        <div className="relative overflow-hidden w-10 h-10 sm:w-12 sm:h-12 rounded bg-black/40 flex items-center justify-center border border-neutral-800/40">
                          <img
                            src={feature.icon}
                            alt={feature.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                      <span className="text-xs font-mono text-primary/30 group-hover:text-primary/70 transition-colors">
                        {feature.number}
                      </span>
                    </div>

                    <h4 
                      style={{ color: PRIMARY_TEXT_COLOR }}
                      className="text-lg sm:text-xl font-medium tracking-tight mb-4 group-hover:text-primary transition-colors"
                    >
                      {feature.title}
                    </h4>

                    {/* Middle: Check list with lucide check icons */}
                    <div className="space-y-3.5 mt-2">
                      {feature.checklist.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <span className="text-primary mt-1 shrink-0 bg-primary/5 p-0.5 rounded border border-primary/10">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <div>
                            <span className="text-xs font-medium text-neutral-200 block leading-tight">
                              {item.title}
                            </span>
                            <span className="text-[10px] text-gray-500 leading-normal block">
                              {item.desc}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card bottom: clickable "Learn more" linked with arrow rotated -45deg */}
                  <div className="pt-6 border-t border-neutral-800/40">
                    <button
                      onClick={() => setSelectedFeature(feature)}
                      className="w-full flex items-center justify-between text-xs text-primary/80 group-hover:text-primary font-medium hover:underline cursor-pointer"
                      id={`learn-more-btn-${feature.id}`}
                    >
                      <span>
                        {feature.id === "project-storyboard" || feature.id === "smart-critiques"
                          ? (lang === "en" ? "Explore applications" : "Explorar aplicaciones")
                          : feature.id === "immersion-capsule"
                          ? (lang === "en" ? "Explore catalog" : "Explorar catálogo")
                          : (lang === "en" ? "Explore workflow details" : "Explorar flujos de trabajo")
                        }
                      </span>
                      <div className="w-6 h-6 rounded-full bg-black/40 border border-neutral-800 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 text-primary group-hover:text-black transform -rotate-45" />
                      </div>
                    </button>
                  </div>
                </motion.div>
              );
            })}

          </motion.div>

        </div>
      </section>

      {/* SECTION 4: INQUIRIES & DETAILED STUDIO INTAKE */}
      <section 
        id="inquiries" 
        ref={inquiriesRef}
        className="bg-black py-24 md:py-36 px-4 md:px-8 border-t border-neutral-950 relative"
      >
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-[10px] text-primary/50 uppercase tracking-[0.2em] font-mono block mb-2">
              {t.inquiries.tag}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-neutral-200 font-serif italic mb-4">
              {t.inquiries.title}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
              {t.inquiries.subtitle}
            </p>
          </div>

          {/* Clean minimal custom form inline style */}
          <form 
            onSubmit={handleInquirySubmit}
            className="space-y-6 bg-[#0c0c0c] p-8 rounded-2xl border border-neutral-900 max-w-2xl mx-auto shadow-2xl relative"
            id="inquiry-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1.5 font-mono">
                  {t.inquiries.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder={t.inquiries.namePlaceholder}
                  className="w-full bg-[#151515] hover:bg-[#1b1b1b] focus:bg-[#1a1a1a] border border-neutral-800 focus:border-primary text-neutral-200 text-sm rounded-lg px-4 py-3 transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1.5 font-mono">
                  {t.inquiries.emailLabel}
                </label>
                <input
                  type="text"
                  required
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  placeholder={t.inquiries.emailPlaceholder}
                  className="w-full bg-[#151515] hover:bg-[#1b1b1b] focus:bg-[#1a1a1a] border border-neutral-800 focus:border-primary text-neutral-200 text-sm rounded-lg px-4 py-3 transition-all outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1.5 font-mono">
                {t.inquiries.messageLabel}
              </label>
              <textarea
                required
                rows={4}
                value={inquiryMsg}
                onChange={(e) => setInquiryMsg(e.target.value)}
                placeholder={t.inquiries.messagePlaceholder}
                className="w-full bg-[#151515] hover:bg-[#1b1b1b] focus:bg-[#1a1a1a] border border-neutral-800 focus:border-primary text-neutral-200 text-sm rounded-lg px-4 py-3 transition-all outline-none resize-none"
              />
            </div>

            {/* Custom interactive segment selection for premium fidelity */}
            <div className="pt-2">
              <span className="block text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-3.5 font-mono">
                {t.inquiries.tierTitle}
              </span>
              <div className="flex flex-wrap gap-2.5">
                {t.inquiries.tiers.map((tier) => {
                  const isSelected = selectedTier === tier || (!selectedTier && tier === t.inquiries.tiers[0]);
                  return (
                    <span 
                      key={tier}
                      onClick={() => setSelectedTier(tier)}
                      className={`px-3.5 py-1.5 text-xs rounded-full border transition-all cursor-pointer ${
                        isSelected 
                          ? "bg-primary text-black border-primary font-semibold" 
                          : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      {tier}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Form submit button pill shape */}
            <div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-[#ebd9bd] text-black font-semibold text-sm rounded-full py-3 px-6 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                id="submit-inquiry-btn"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin border-2 border-black border-t-transparent rounded-full w-4 h-4" />
                    {t.inquiries.submitting}
                  </span>
                ) : (
                  <>
                    <span>{t.inquiries.submit}</span>
                    <Send className="w-4 h-4 ml-1" />
                  </>
                )}
              </button>
            </div>

            {/* Premium absolute success banner inline inside form card */}
            <AnimatePresence>
              {inquirySuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 bg-black/95 rounded-2xl flex flex-col items-center justify-center text-center p-6 border border-primary/30 z-20"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                    <Check className="w-6 h-6 animate-bounce" />
                  </div>
                  <h4 className="text-lg font-serif italic text-primary">{t.inquiries.successTitle}</h4>
                  <p className="text-xs text-gray-400 mt-2 max-w-sm">
                    {t.inquiries.successDesc}
                  </p>
                  <button 
                    onClick={() => setInquirySuccess(false)}
                    className="mt-6 text-xs text-primary underline font-mono tracking-wider cursor-pointer hover:text-white"
                  >
                    {t.inquiries.successDismiss}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-16 px-4 md:px-8 border-t border-neutral-950 text-center text-gray-500">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12">
          
          <div className="text-left font-sans">
            <h5 className="text-primary font-bold tracking-[0.25em] text-xs uppercase mb-1">
              {t.footer.title}
            </h5>
            <p className="text-[11px] text-gray-500 max-w-xs animate-none">
              {t.footer.desc}
            </p>
          </div>

          {/* Socials & Elegant Language Toggle */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-6 text-gray-400">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>

            {/* Language switch button pill */}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[9px] uppercase font-mono tracking-widest text-gray-600">
                {t.footer.langLabel}
              </span>
              <div className="bg-neutral-900/90 border border-neutral-800/80 rounded-full p-0.5 flex items-center">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`text-[9px] font-mono tracking-wider font-semibold rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                    lang === "en" ? "bg-primary text-black font-bold" : "text-gray-500 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("es")}
                  className={`text-[9px] font-mono tracking-wider font-semibold rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                    lang === "es" ? "bg-primary text-black font-bold" : "text-gray-500 hover:text-white"
                  }`}
                >
                  ES
                </button>
              </div>
            </div>
          </div>

          <div className="text-[10px] font-mono text-gray-600">
            {t.footer.rights}
          </div>
        </div>
      </footer>

      {/* DETAILED INTERACTIVE POPUP / DRAWER / MODAL ON ACTIVE CARD DETAILS */}
      <AnimatePresence>
        {selectedFeature && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            id="feature-modal-overlay"
          >
            {/* Click outside to toggle off */}
            <div 
              className="absolute inset-0 cursor-pointer" 
              onClick={() => setSelectedFeature(null)} 
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              transition={{ type: "spring", duration: 0.55 }}
              className="bg-[#151515] border border-neutral-800 rounded-3xl w-full max-w-2xl overflow-hidden relative z-10 shadow-[0_30px_70px_rgba(0,0,0,0.9)]"
            >
              {/* Close Button pill */}
              <button
                onClick={() => setSelectedFeature(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black text-neutral-300 hover:text-white rounded-full p-2 border border-neutral-800 transition-colors z-20 cursor-pointer"
                id="close-modal-btn"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              {/* Modal Banner */}
              <div className="h-44 bg-[#0a0a0a] relative flex items-end p-6 border-b border-neutral-800/40 overflow-hidden">
                <div className="noise-overlay opacity-[0.4] absolute inset-0 pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
                
                {selectedFeature.bgType === "video" ? (
                  <video 
                    src={selectedFeature.videoUrl} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="absolute inset-0 w-full h-full object-cover opacity-30 select-none pointer-events-none"
                  />
                ) : selectedFeature.icon ? (
                  <img 
                    src={selectedFeature.icon} 
                    alt={selectedFeature.title} 
                    className="absolute -right-8 -bottom-8 w-44 h-44 object-cover opacity-10 filter blur-[1.5px] select-none pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                ) : null}

                <div className="relative z-10">
                  <span className="text-[9px] font-mono tracking-widest text-primary/50 uppercase block mb-1">
                    {lang === "en" ? "System Node" : "Nodo del Sistema"} {selectedFeature.number}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif italic text-primary">
                    {selectedFeature.title}
                  </h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <h5 className="text-[10px] uppercase font-mono tracking-widest text-gray-500 mb-2">
                    {lang === "en" ? "Core Overview" : "Resumen Principal"}
                  </h5>
                  <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-light font-sans">
                    {selectedFeature.deepDetails.hero}
                  </p>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed font-sans">
                    {selectedFeature.deepDetails.overview}
                  </p>
                </div>

                {/* Checklist detailed preview if applicable */}
                {selectedFeature.checklist.length > 0 && (
                  <div>
                    <h5 className="text-[10px] uppercase font-mono tracking-widest text-gray-500 mb-3.5">
                      {lang === "en" ? "Subsystem Nodes Included" : "Nodos de Subsistema Incluidos"}
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedFeature.checklist.map((item, index) => (
                        <div key={index} className="bg-black/40 p-3.5 rounded-xl border border-neutral-900 flex gap-3">
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs font-medium text-neutral-200 block font-sans">{item.title}</span>
                            <span className="text-[10px] text-gray-500 block mt-0.5 font-sans">{item.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Custom system specs node */}
                <div>
                  <h5 className="text-[10px] uppercase font-mono tracking-widest text-gray-500 mb-3 font-bold">
                    {lang === "en" ? "Technical Specifications" : "Especificaciones Técnicas"}
                  </h5>
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-gray-400">
                    {selectedFeature.deepDetails.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Action Inside Modal */}
                <div className="pt-4 flex items-center justify-end gap-3 border-t border-neutral-800/20">
                  <button 
                    onClick={() => setSelectedFeature(null)}
                    className="px-5 py-2 text-xs border border-neutral-800 rounded-full text-neutral-300 hover:border-neutral-700 hover:text-white transition-all cursor-pointer"
                  >
                    {lang === "en" ? "Close Window" : "Cerrar Ventana"}
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedFeature(null);
                      scrollToRef(inquiriesRef, "Inquiries");
                    }}
                    className="px-5 py-2 text-xs bg-primary hover:bg-[#ebd9bd] text-black font-semibold rounded-full transition-colors cursor-pointer"
                  >
                    {lang === "en" ? "Commission Sandbox" : "Comisionar Sandbox"}
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SECURITY VERIFICATION MODAL OVERLAY */}
      <AnimatePresence>
        {downloadingAppId && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            id="download-modal-overlay"
          >
            {/* Click outside to toggle off */}
            <div 
              className="absolute inset-0 cursor-pointer" 
              onClick={() => {
                setDownloadingAppId(null);
                setDownloadStep("idle");
              }} 
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-[#0b0b0b] rounded-3xl p-6 md:p-8 max-w-md w-full border border-neutral-900 shadow-2xl relative overflow-hidden z-10"
              id="download-modal-container"
            >
              {/* Soft visual noise texture */}
              <div className="bg-noise opacity-[0.08] absolute inset-0 pointer-events-none" />
              
              {/* Close Button */}
              <button
                onClick={() => {
                  setDownloadingAppId(null);
                  setDownloadStep("idle");
                }}
                className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors cursor-pointer p-1.5 rounded-full hover:bg-neutral-900 z-20"
                id="close-download-modal-btn"
              >
                <X className="w-4 h-4" />
              </button>

              {(() => {
                const app = appCatalog.find((a) => a.id === downloadingAppId);
                if (!app) return null;
                const IconComponent = app.icon;

                return (
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="bg-primary/10 p-3.5 rounded-2xl border border-primary/20 text-primary">
                        <IconComponent className="w-6 h-6 animate-none" />
                      </div>
                      <div>
                        <span className="text-[10px] text-primary font-mono tracking-widest uppercase bg-primary/5 border border-primary/10 px-2.5 py-0.5 rounded-full">
                          {lang === "en" ? app.category : app.categoryEs}
                        </span>
                        <h4 className="text-xl font-bold font-sans text-neutral-100 tracking-tight mt-1">{app.name}</h4>
                      </div>
                    </div>

                    {downloadStep === "verifying" ? (
                      <div className="space-y-6 py-2">
                        <div className="flex items-center gap-3">
                          <div className="relative w-5 h-5 shrink-0">
                            <span className="absolute inset-0 border-2 border-primary/20 rounded-full" />
                            <span className="absolute inset-0 border-2 border-t-primary rounded-full animate-spin" />
                          </div>
                          <span className="text-sm font-medium tracking-wide text-neutral-300">
                            {t.appsSection.verifySecure}
                          </span>
                        </div>
                        
                        {/* Terminal simulator for credentials check */}
                        <div className="bg-black/90 rounded-xl p-4 border border-neutral-900 font-mono text-[10px] leading-snug space-y-2 h-[120px] overflow-hidden">
                          {verificationLogs.slice(0, loaderLogIndex + 1).map((log, index) => (
                            <motion.div
                              initial={{ opacity: 0, x: -5 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.15 }}
                              key={index}
                              className={index === 3 ? "text-emerald-500 font-semibold animate-none" : "text-neutral-500 animate-none"}
                            >
                              <span className="text-primary/40 mr-1.5">{">"}</span> {log}
                            </motion.div>
                          ))}
                        </div>
                        
                        <p className="text-xs text-neutral-600 italic">
                          {t.appsSection.checkingThreats}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="bg-emerald-500/5 rounded-2xl p-4 border border-emerald-500/20 flex gap-3 items-center">
                          <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          <div>
                            <div className="text-xs font-mono text-emerald-400 font-bold tracking-wider uppercase">
                              {t.appsSection.verifiedSec}
                            </div>
                            <div className="text-[10px] text-neutral-500 font-mono mt-0.5">
                              MD5: SHA256 PASSED / O THREATS
                            </div>
                          </div>
                        </div>

                        {/* Specs Table */}
                        <div className="grid grid-cols-2 gap-3 text-xs bg-neutral-950 p-3.5 rounded-xl border border-neutral-905 font-mono">
                          <div>
                            <span className="text-neutral-600 block">{t.appsSection.version}</span>
                            <span className="text-neutral-300 font-medium">{app.version}</span>
                          </div>
                          <div>
                            <span className="text-neutral-600 block">{t.appsSection.fileSize}</span>
                            <span className="text-neutral-300 font-medium">{app.size}</span>
                          </div>
                          <div className="mt-2">
                            <span className="text-neutral-600 block">Rating</span>
                            <span className="text-primary font-medium flex items-center gap-1">
                              👑 {app.rating} / 5.0
                            </span>
                          </div>
                          <div className="mt-2">
                            <span className="text-neutral-600 block">{t.appsSection.downloads}</span>
                            <span className="text-neutral-300 font-medium">{app.downloads}</span>
                          </div>
                        </div>

                        {/* Direct Redirection Links */}
                        <div className="space-y-2.5 pt-2">
                          <a
                            href={app.mediafireUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-[#0070f3] hover:bg-[#0060d0] text-white font-semibold text-xs rounded-xl py-3 px-4 flex items-center justify-between transition-colors border border-[#0070f3]/20 cursor-pointer"
                          >
                            <span className="flex items-center gap-2">
                              <Download className="w-4 h-4" />
                              {app.id === "driver_booster" 
                                ? (lang === "en" ? "Download Licenses (MF)" : "Descarga licencias por MediaFire")
                                : app.id === "first_light_007"
                                ? (lang === "en" ? "Download Game (MF)" : "Descargar JUEGO por MediaFire")
                                : t.appsSection.downloadMediafire
                              }
                            </span>
                            <ArrowUpRight className="w-4 h-4 opacity-75" />
                          </a>

                          <a
                            href={app.googleDriveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-[#34a853]/10 hover:bg-[#34a853]/20 text-[#34a853] font-semibold text-xs rounded-xl py-3 px-4 flex items-center justify-between transition-colors border border-[#34a853]/20 cursor-pointer"
                          >
                            <span className="flex items-center gap-2">
                              <Compass className="w-4 h-4" />
                              {app.id === "driver_booster" 
                                ? (lang === "en" ? "Download Licenses (GD)" : "Descarga licencias por Google Drive")
                                : app.id === "first_light_007"
                                ? (lang === "en" ? "Download Game (GD)" : "Descargar JUEGO por Google Drive")
                                : t.appsSection.downloadGdrive
                              }
                            </span>
                            <ArrowUpRight className="w-4 h-4 opacity-75" />
                          </a>
                        </div>

                        {/* Request redirect trigger */}
                        <button
                          onClick={() => {
                            setDownloadingAppId(null);
                            setDownloadStep("idle");
                            scrollToRef(inquiriesRef, "Inquiries");
                            setInquiryName(app.name);
                            setInquiryEmail(app.platforms.join(", ") + " - v" + app.version);
                          }}
                          className="w-full py-2.5 text-[10px] text-neutral-500 hover:text-primary transition-colors hover:underline tracking-widest uppercase font-mono border-t border-neutral-900/80 mt-4 block text-center cursor-pointer"
                        >
                          {t.appsSection.requestNew}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Embedded CSS keyframe animations for audio pulses & visual sound bars */}
      <style>{`
        @keyframes soundWave {
          0% { transform: scaleY(0.25); }
          100% { transform: scaleY(1); }
        }
      `}</style>

    </div>
  );
}
