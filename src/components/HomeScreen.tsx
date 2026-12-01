import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Scan,
  Activity,
  ShieldCheck,
  Users,
  CheckCircle2,
  ChevronRight,
  Fingerprint,
} from 'lucide-react';
import { MainTab } from './Navbar';
import { useLanguage } from '../context/LanguageContext';

interface Props {
  onStartAnalysis: () => void;
  onNavigateTab: (tab: MainTab) => void;
}

export const HomeScreen: React.FC<Props> = ({
  onStartAnalysis,
  onNavigateTab,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-stone-50 text-stone-900 selection:bg-rose-200 selection:text-rose-950">
      {/* =========================================================================
          HERO SECTION: ÉCRAN D'ACCUEIL DERMESTHETIC PRO
         ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F7F3EE] via-[#EFE7DE] to-[#F7F3EE] border-b border-[#E5DACD] pt-6 pb-12 sm:pt-10 sm:pb-16 lg:py-16">
        {/* Soft champagne & gold ambient glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-rose-200/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-96 h-96 rounded-full bg-amber-100/40 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT COLUMN: Logo, Title, Signature & Actions */}
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
              {/* Logo Dermesthetic Pro */}
              <div className="inline-flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-950 via-rose-900 to-stone-900 text-rose-200 flex items-center justify-center shadow-md shadow-rose-950/20">
                  <Sparkles className="w-6 h-6 text-rose-300" />
                </div>
                <div className="text-left">
                  <div className="font-serif font-bold text-2xl tracking-tight text-stone-950 leading-none">
                    DermEsthetic{' '}
                    <span className="text-rose-800 font-sans text-xs font-bold tracking-widest uppercase ml-1 px-2 py-0.5 rounded-full bg-rose-100 border border-rose-200/80">
                      PRO
                    </span>
                  </div>
                  <span className="text-[11px] uppercase tracking-widest text-stone-500 font-semibold block mt-1">
                    {t.home.instituteBadge}
                  </span>
                </div>
              </div>

              {/* Main Title */}
              <div className="space-y-3">
                <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-stone-950 leading-[1.15] tracking-tight">
                  {t.home.heroTitle}
                </h1>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {t.home.heroSubtitle}
                </p>
              </div>

              {/* Official Signature */}
              <div className="p-4 rounded-2xl bg-white/70 backdrop-blur-xs border border-[#E3D6C8] shadow-xs inline-block text-left max-w-md">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-800"></span>
                  <span className="font-serif font-bold text-xs uppercase tracking-wider text-rose-950">
                    DERMESTHETIC PRO
                  </span>
                </div>
                <p className="font-serif italic text-stone-800 text-sm sm:text-base font-medium">
                  {t.home.signatureQuote}
                </p>
              </div>

              {/* Primary Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={onStartAnalysis}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-950 via-rose-900 to-stone-900 hover:from-rose-900 hover:to-stone-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 group cursor-pointer border border-rose-800/40"
                >
                  <Sparkles className="w-4 h-4 text-rose-300 group-hover:scale-110 transition-transform" />
                  <span>{t.home.startAnalysisBtn}</span>
                  <ArrowRight className="w-4 h-4 text-rose-300 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateTab('scanner')}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-white/80 hover:bg-white text-stone-800 font-semibold text-sm border border-stone-300/90 shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Scan className="w-4 h-4 text-rose-800" />
                  <span>{t.home.scanProductBtn}</span>
                </button>
              </div>

              {/* Reassurance Tags */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-4 text-xs text-stone-600">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{t.home.tagAi}</span>
                </span>
                <span aria-hidden="true" className="text-stone-300">·</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{t.home.tagMapping}</span>
                </span>
                <span aria-hidden="true" className="text-stone-300">·</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{t.home.tagGdpr}</span>
                </span>
              </div>
            </div>

            {/* RIGHT / CENTER COLUMN: Portrait with Facial Mapping */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="relative w-full max-w-xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-2 border-white/80 bg-stone-100 group">
                <img
                  src="/hero-facial-mapping.jpg"
                  alt="Dermesthetic Pro"
                  className="w-full h-auto max-h-[520px] object-cover object-center transition-transform duration-700 group-hover:scale-[1.01]"
                  loading="eager"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent pointer-events-none" />

                {/* Floating Aesthetic Overlay Badges */}
                <div className="absolute top-4 left-4 p-2.5 rounded-2xl bg-white/90 backdrop-blur-md border border-white/80 shadow-md flex items-center gap-2.5 text-xs">
                  <div className="w-7 h-7 rounded-xl bg-rose-950 text-rose-200 flex items-center justify-center shrink-0">
                    <Fingerprint className="w-4 h-4 text-rose-300" />
                  </div>
                  <div>
                    <span className="font-bold text-stone-900 block leading-tight">
                      {t.home.badge3dTitle}
                    </span>
                    <span className="text-[10px] text-stone-600">{t.home.badge3dSub}</span>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 p-3 sm:p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-white/80 shadow-lg flex items-center justify-between text-xs gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span className="font-bold text-stone-900 text-xs">{t.home.glowIndex}</span>
                    </div>
                    <p className="text-[11px] text-stone-600 hidden sm:block">
                      {t.home.glowStatus}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onStartAnalysis}
                    className="px-3.5 py-2 rounded-xl bg-rose-950 hover:bg-rose-900 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <span>{t.home.launchScanBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-rose-300" />
                  </button>
                </div>
              </div>

              <div className="mt-4 text-center">
                <span className="text-[11px] tracking-widest uppercase font-serif font-semibold text-stone-600">
                  {t.home.imageCaption}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CLINICAL MODULES SECTION
         ========================================================================= */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs uppercase font-bold tracking-wider text-rose-800">
            {t.home.modulesEyebrow}
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
            {t.home.modulesTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            {t.home.modulesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1 */}
          <div
            onClick={() => onNavigateTab('diagnostic')}
            className="group p-6 rounded-3xl bg-white border border-stone-200 shadow-xs hover:shadow-md hover:border-rose-300 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-rose-950 transition-colors">
                  {t.home.card1Title}
                </h3>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  {t.home.card1Desc}
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-rose-900">
              <span>{t.home.card1Cta}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2 */}
          <div
            onClick={() => onNavigateTab('scanner')}
            className="group p-6 rounded-3xl bg-white border border-stone-200 shadow-xs hover:shadow-md hover:border-rose-300 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Scan className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-rose-950 transition-colors">
                  {t.home.card2Title}
                </h3>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  {t.home.card2Desc}
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-rose-900">
              <span>{t.home.card2Cta}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3 */}
          <div
            onClick={() => onNavigateTab('actives')}
            className="group p-6 rounded-3xl bg-white border border-stone-200 shadow-xs hover:shadow-md hover:border-rose-300 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-emerald-950 transition-colors">
                  {t.home.card3Title}
                </h3>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  {t.home.card3Desc}
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-emerald-900">
              <span>{t.home.card3Cta}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4 */}
          <div
            onClick={() => onNavigateTab('clients')}
            className="group p-6 rounded-3xl bg-white border border-stone-200 shadow-xs hover:shadow-md hover:border-rose-300 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-stone-950 transition-colors">
                  {t.home.card4Title}
                </h3>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  {t.home.card4Desc}
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-stone-900">
              <span>{t.home.card4Cta}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
