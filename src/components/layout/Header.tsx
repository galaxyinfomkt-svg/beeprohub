"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import LanguageSwitcher from "./LanguageSwitcher";
import { PHONE, PHONE_LINK, WHATSAPP_LINK, LOGIN_URL, EMAIL } from "@/lib/utils";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const links = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}/about`, label: t("about") },
    { href: `/${locale}/services`, label: t("services") },
    { href: `/${locale}/pricing`, label: t("pricing") },
    { href: `/${locale}/blog`, label: t("blog") },
    { href: `/${locale}/beeprocard`, label: t("beeprocard") },
    { href: `/${locale}/contact`, label: t("contact") },
  ];

  return (
    <>
      {/* Fixed wrapper for top bar + nav */}
      <div className="fixed top-0 left-0 right-0 z-[1000]">
        {/* Tarja superior — visível em mobile e desktop.
            Antes era `hidden sm:block`: telefone, idioma e login só existiam no
            desktop. Agora o e-mail da empresa é o item principal e aparece nos
            dois; no mobile o telefone acompanha e os itens secundários (badge,
            idioma, login) recuam para o menu, que já os tem. */}
        <div className="bg-dark text-white text-[11px] sm:text-xs h-9 sm:h-11 flex items-center overflow-hidden">
          <div className="max-w-6xl mx-auto w-full px-3 sm:px-4 flex flex-nowrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-1.5 text-white/90 hover:text-primary transition-colors min-w-0"
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="truncate">{EMAIL}</span>
              </a>

              <a href={PHONE_LINK} className="hidden md:flex items-center gap-1.5 text-primary font-semibold hover:text-primary-hover transition-colors whitespace-nowrap">
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {PHONE}
              </a>

              <span className="hidden xl:inline bg-primary text-dark font-bold px-3 py-0.5 rounded-full text-[10px] whitespace-nowrap animate-pulse motion-reduce:animate-none">
                {locale === "pt" ? "Teste Gratis por 14 Dias!" : locale === "es" ? "Prueba Gratis 14 Dias!" : "Free 14-Day Trial!"}
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <a href={PHONE_LINK} className="md:hidden flex items-center gap-1 text-primary font-semibold whitespace-nowrap" aria-label={PHONE}>
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {PHONE}
              </a>
              <div className="hidden sm:block"><LanguageSwitcher /></div>
              <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className="hidden lg:inline text-gray-400 hover:text-primary transition-colors whitespace-nowrap">
                {locale === "pt" ? "JA TENHO CONTA" : locale === "es" ? "YA TENGO CUENTA" : "LOGIN"}
              </a>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <header className={`transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-100" : "bg-white/90 backdrop-blur-md border-b border-gray-200/50"}`}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <Link href={`/${locale}`} className="shrink-0">
                <Image src="/images/logo.png" alt="Bee Pro Hub" width={130} height={44} className="h-10 w-auto" priority />
              </Link>

              <nav className="hidden lg:flex items-center gap-5">
                {links.map((link) => (
                  <Link key={link.href} href={link.href} className="text-[13px] font-semibold text-gray-600 hover:text-primary uppercase tracking-wide transition-colors relative group whitespace-nowrap">
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </nav>

              <div className="hidden lg:flex items-center gap-3">
                <a href={PHONE_LINK} className="text-sm font-bold text-primary">{PHONE}</a>
                <Link href={`/${locale}/contact`} className="bg-gradient-to-r from-primary to-primary-hover text-dark font-bold px-5 py-2.5 rounded-xl text-sm shadow-glow animate-pulse-yellow btn-shine whitespace-nowrap">
                  {t("getDemo")}
                </Link>
              </div>

              <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-dark" aria-label="Menu">
                <svg width={28} height={28} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileOpen
                    ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                </svg>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[999] bg-white flex flex-col pt-20 overflow-y-auto">
          <nav className="flex flex-col px-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-dark text-lg font-semibold py-3.5 px-4 border-b border-gray-100 uppercase tracking-wide">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="p-6 flex flex-col gap-4 mt-auto border-t border-gray-100">
            <LanguageSwitcher />
            <a href={PHONE_LINK} className="text-center text-primary font-bold text-xl py-2">{PHONE}</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold text-lg py-3 rounded-xl">
              <svg width={22} height={22} fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
              WhatsApp
            </a>
            <Link href={`/${locale}/contact`} onClick={() => setMobileOpen(false)} className="btn-primary text-center text-lg">{t("getDemo")}</Link>
            <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className="text-center text-gray-500 text-sm">
              {locale === "pt" ? "JA TENHO CONTA" : locale === "es" ? "YA TENGO CUENTA" : "LOGIN"} &rarr;
            </a>
          </div>
        </div>
      )}
    </>
  );
}
