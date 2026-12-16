import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Globe, Heart, User, Wallet } from "lucide-react";
import { useEffect } from "react";

import giveawayImage from "@/assets/giveaway.jpg.asset.json";
import heroImage from "@/assets/hero.jpg.asset.json";
import { Beats } from "@/components/site/Beats";
import { Fire } from "@/components/site/Fire";
import { Logo } from "@/components/site/Logo";
import { Mascot } from "@/components/site/Mascot";
import { Merch } from "@/components/site/Merch";
import {
  BTN_OUTLINE,
  BTN_PRIMARY,
  InstagramIcon,
  SectionHeading,
  TelegramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/site/ui";
import { LINKS, SECTIONS, TRACKS, formatDate } from "@/lib/catalog";
import { playScratch } from "@/lib/scratch";

const TITLE = "RESPUBLICA — Андеграундний реп-колектив і саунд";
const OG_DESCRIPTION =
  "Хіп-хоп спільнота";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      {
        name: "description",
        content: "Хіп-хоп спільнота",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: OG_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "uk_UA" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** Section link in heavy streetwear block lettering; snaps to red with a hard shadow on hover. */
function NavLink({ id, label, className }: { id: string; label: string; className: string }) {
  return (
    <a
      href={`#${id}`}
      className={`block whitespace-nowrap border-2 border-foreground bg-background text-center font-hoodrich uppercase leading-none tracking-tighter text-foreground transition duration-150 hover:-translate-y-0.5 hover:-skew-x-6 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[4px_4px_0_var(--foreground)] focus-visible:-skew-x-6 focus-visible:border-primary focus-visible:bg-primary focus-visible:shadow-[4px_4px_0_var(--foreground)] focus-visible:outline-hidden active:translate-y-0 active:shadow-none motion-reduce:transition-none ${className}`}
    >
      {label}
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href="#top" className="shrink-0">
          <Logo className="h-9 md:h-10" />
        </a>
        <nav
          className="hidden items-center gap-1 md:flex lg:gap-2 xl:gap-3"
          aria-label="Головна навігація"
        >
          {SECTIONS.map((s) => (
            <NavLink key={s.id} id={s.id} label={s.label} className="px-1 py-2 text-[9px] lg:px-2 lg:text-[11px] xl:px-3 xl:text-sm" />
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/cabinet"
            aria-label="Особистий кабінет"
            className="inline-flex items-center gap-2 rounded-sm border border-foreground/40 px-3 py-2 text-sm font-bold uppercase transition hover:border-primary-glow hover:text-primary-glow"
          >
            <User className="size-4" aria-hidden /> <span className="hidden sm:inline md:hidden 2xl:inline">Кабінет</span>
          </Link>
          <a
            href={LINKS.youtube}
            target="_blank"
            rel="noreferrer"
            aria-label="RESPUBLICA на YouTube"
            className="inline-flex md:hidden 2xl:inline-flex items-center gap-2 rounded-sm border border-foreground/40 px-3 py-2 text-sm font-bold uppercase transition hover:border-primary-glow hover:text-primary-glow"
          >
            <YouTubeIcon className="size-4" /> <span className="hidden lg:inline">YouTube</span>
          </a>
          <a
            href={LINKS.tiktok}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-3 py-2 text-sm font-bold uppercase text-primary-foreground transition hover:bg-primary-glow hover:shadow-[var(--shadow-glow)] sm:px-4"
          >
            <TikTokIcon className="size-4" /> <span className="md:hidden lg:inline">TikTok</span>
          </a>
        </div>
      </div>
      {/* Phone-only section buttons: the desktop menu above is hidden below md. */}
      <nav
        aria-label="Розділи сайту"
        className="grid grid-cols-4 gap-2 border-t border-border px-3 pb-3 pt-2 md:hidden"
      >
        {SECTIONS.map((s) => (
          <NavLink key={s.id} id={s.id} label={s.label} className="px-0.5 py-2.5 text-[9px]" />
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[88vh] items-center overflow-hidden">
      <img
        src={heroImage.url}
        alt="Андеграундний реп-концерт у червоному світлі"
        width={1792}
        height={1008}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_oklab,var(--primary)_45%,transparent),transparent_60%)]" />
      <div className="street-texture absolute inset-0 opacity-40" />
      <div className="absolute inset-0 bg-linear-to-b from-background/40 via-transparent to-background" />
      <Fire className="absolute inset-x-0 bottom-0 h-64" />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-24 text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.5em] text-primary-glow">Народжені в андеграунді</p>
        <h1 className="relative isolate mx-auto w-full max-w-3xl">
          <span className="absolute inset-0 -z-10 rounded-full bg-background/85 blur-xl" aria-hidden="true" />
          <Logo priority className="w-full drop-shadow-[0_0_30px_var(--primary)]" />
        </h1>
        <p className="chrome-3d mt-4 text-lg font-bold uppercase tracking-[0.3em] md:text-xl">
          Творче хіп-хоп об’єднання
        </p>
        <p className="chrome-3d mt-2 text-lg font-bold uppercase tracking-[0.3em] md:text-xl">
          Офіційний сайт
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a href={LINKS.youtube} target="_blank" rel="noreferrer" className={BTN_PRIMARY}>
            <YouTubeIcon className="size-5" /> Слухати на YouTube
          </a>
          <a href={LINKS.tiktok} target="_blank" rel="noreferrer" className={BTN_OUTLINE}>
            <TikTokIcon className="size-5" /> TikTok @res_publica_kr
          </a>
        </div>
      </div>
    </section>
  );
}

function Donate() {
  return (
    <section id="donate" className="scroll-mt-40 border-y border-primary/30 bg-primary/10 md:scroll-mt-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 md:flex-row md:items-center">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.4em] text-primary-glow">01 / Підтримка</p>
          <h2 className="chrome-3d font-display text-4xl uppercase leading-none md:text-6xl">Підтримати RESPUBLICA</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Ваш донат допомагає колективу створювати нові треки, відео та ексклюзивні біти.
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 md:w-auto">
          <a href={LINKS.donatello} target="_blank" rel="noreferrer" className={`${BTN_PRIMARY} w-full`}>
            <Heart className="size-5" aria-hidden /> Донатити тут <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <a href={LINKS.monobank} target="_blank" rel="noreferrer" className={`${BTN_OUTLINE} w-full`}>
            <Wallet className="size-5" aria-hidden /> Банка monobank <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Music() {
  return (
    <section id="music" className="mx-auto max-w-6xl scroll-mt-40 px-4 py-24 md:scroll-mt-16">
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading k="02 / Музика" t="Нові треки та відео" />
        <a
          href={LINKS.youtube}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-glow hover:text-foreground"
        >
          Офіційний YouTube-канал <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TRACKS.map((t) => (
          <article key={t.title} className="chrome-border glow overflow-hidden rounded-md">
            <div className="aspect-video bg-background">
              <iframe
                className="size-full"
                src={`https://www.youtube.com/embed/${t.youtubeId}`}
                title={t.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-5">
              <h3 className="chrome-3d font-display text-2xl uppercase">{t.title}</h3>
              <p className="text-sm text-muted-foreground">{t.feat}</p>
              <div className="mt-4 flex items-center justify-between gap-2">
                <time dateTime={t.date} className="text-xs uppercase tracking-widest text-muted-foreground">
                  {formatDate(t.date)}
                </time>
                <a
                  href={`https://www.youtube.com/watch?v=${t.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-2.5 py-1 text-xs font-bold uppercase text-primary-foreground hover:bg-primary-glow"
                >
                  <YouTubeIcon className="size-3.5" /> Дивитися на YouTube
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Giveaway() {
  return (
    <section id="giveaway" className="scroll-mt-40 border-t border-primary/30 bg-primary/10 md:scroll-mt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-24 md:grid-cols-2">
        <img
          src={giveawayImage.url}
          alt="Розіграш подарунків: ящик із солодощами, напоями та мерчем RES PUBLICA серед новорічних прикрас"
          width={388}
          height={513}
          loading="lazy"
          className="chrome-border glow mx-auto w-full max-w-sm rounded-md"
        />
        <div>
          <SectionHeading k="05 / Розіграш" t="Розіграш подарунків" />
          <p className="mt-6 text-lg text-foreground/90">
            Кожен донат від 100 гривень на Donatello приймає участь в розіграші, вкажіть свої контактні дані, і
            невдовзі переможець буде обраний!
          </p>
          <a href={LINKS.donatello} target="_blank" rel="noreferrer" className={`${BTN_PRIMARY} mt-8`}>
            <Heart className="size-5" aria-hidden /> Взяти участь <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Online() {
  return (
    <section id="online" className="scroll-mt-40 border-t border-border md:scroll-mt-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-20 md:flex-row md:items-center">
        <div>
          <SectionHeading k="06 / Ми в мережі" t="Ми в мережі" />
          <p className="mt-6 max-w-2xl text-muted-foreground">Усі наші посилання на одній сторінці.</p>
        </div>
        <a href={LINKS.online} target="_blank" rel="noreferrer" className={`${BTN_PRIMARY} w-full shrink-0 md:w-auto`}>
          <Globe className="size-5" aria-hidden /> respubkr.mssg.me <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}

const SOCIAL_OUTLINE =
  "inline-flex items-center gap-4 rounded-sm border-2 border-primary px-6 py-5 font-display text-2xl uppercase tracking-wider text-primary-glow transition hover:bg-primary hover:text-primary-foreground hover:shadow-[var(--shadow-glow)] md:px-8 md:text-4xl";

function Socials() {
  return (
    <footer id="socials" className="scroll-mt-40 border-t border-border bg-background py-20 md:scroll-mt-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-primary-glow">07 / Соцмережі</p>
        <div className="flex w-full flex-col items-center justify-center gap-4 lg:flex-row lg:flex-wrap">
          <a
            href={LINKS.tiktok}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-4 rounded-sm border-2 border-foreground bg-primary px-6 py-5 font-display text-2xl uppercase tracking-wider text-primary-foreground transition hover:bg-foreground hover:text-primary hover:shadow-[var(--shadow-glow)] md:px-8 md:text-4xl"
          >
            <TikTokIcon className="size-8 md:size-10" /> @res_publica_kr
          </a>
          <a href={LINKS.youtube} target="_blank" rel="noreferrer" className={SOCIAL_OUTLINE}>
            <YouTubeIcon className="size-8 md:size-10" /> YouTube
          </a>
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="RESPUBLICA в Instagram — @respublicakr"
            className={SOCIAL_OUTLINE}
          >
            <InstagramIcon className="size-8 md:size-10" /> Instagram
          </a>
          <a
            href={LINKS.telegram}
            target="_blank"
            rel="noreferrer"
            aria-label="RESPUBLICA в Telegram — @ResPubKR"
            className={SOCIAL_OUTLINE}
          >
            <TelegramIcon className="size-8 md:size-10" /> Telegram
          </a>
        </div>
        <p className="text-sm text-muted-foreground">© RESPUBLICA</p>
      </div>
    </footer>
  );
}

function Index() {
  // Every button and link on the page answers a press with a vinyl scratch.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest("button:not(:disabled), a[href]")) playScratch();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Donate />
      <Music />
      <Beats />
      <Merch />
      <Giveaway />
      <Online />
      <Socials />
      <Mascot />
    </div>
  );
}
