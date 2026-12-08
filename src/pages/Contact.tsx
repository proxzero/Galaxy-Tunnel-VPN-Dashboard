import { ExternalLink, Megaphone, Send } from 'lucide-react';
import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { i18n } from '../i18n';

function FacebookIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
    </svg>
  );
}

export function Contact() {
  const { language } = useAppContext();
  const t = i18n[language];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-100 mb-2">{t.contactTitle}</h1>
        <p className="text-sm font-medium text-stone-600 dark:text-stone-400 tracking-wide">{t.contactSubtitle}</p>
      </div>

      <div className="space-y-6">
        {/* Telegram Section */}
        <div>
          <h2 className="text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-3 px-1">
            {t.contactTelegramSection}
          </h2>
          <div className="space-y-3">
            <a
              href="https://t.me/galaxy_tunnel_mm"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-5 transition-all hover:border-sky-500 dark:hover:border-sky-500 hover:-translate-y-0.5 hover:shadow-lg dark:hover:shadow-zinc-900/50"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                  <Megaphone className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wide">
                    {t.contactChannelLabel}
                  </div>
                  <div className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5 truncate">
                    @galaxy_tunnel_mm
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {t.contactChannelDesc}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-stone-400 shrink-0" />
            </a>

            <a
              href="https://t.me/saiwinyeintun"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-5 transition-all hover:border-blue-500 dark:hover:border-blue-500 hover:-translate-y-0.5 hover:shadow-lg dark:hover:shadow-zinc-900/50"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <Send className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                    {t.contactAdminLabel}
                  </div>
                  <div className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5 truncate">
                    @saiwinyeintun
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {t.contactAdminDesc}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-stone-400 shrink-0" />
            </a>
          </div>
        </div>

        {/* Facebook Section */}
        <div>
          <h2 className="text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-3 px-1">
            {t.contactFacebookSection}
          </h2>
          <div className="space-y-3">
            <a
              href="https://www.facebook.com/sai.w.tun.331"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-5 transition-all hover:border-indigo-500 dark:hover:border-indigo-500 hover:-translate-y-0.5 hover:shadow-lg dark:hover:shadow-zinc-900/50"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <FacebookIcon className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                    {t.contactFbProfileLabel}
                  </div>
                  <div className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5 truncate">
                    facebook.com/sai.w.tun.331
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {t.contactFbProfileDesc}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-stone-400 shrink-0" />
            </a>

            <a
              href="https://www.facebook.com/share/14x2Eugfmyk/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-5 transition-all hover:border-indigo-500 dark:hover:border-indigo-500 hover:-translate-y-0.5 hover:shadow-lg dark:hover:shadow-zinc-900/50"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <FacebookIcon className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                    {t.contactFbShareLabel}
                  </div>
                  <div className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5 truncate">
                    fb.com/share/14x2Eugfmyk
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {t.contactFbShareDesc}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-stone-400 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
