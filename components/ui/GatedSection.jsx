'use client'

import { Lock } from 'lucide-react'
import { useT } from '../../lib/translations.js'

// Wraps a section of the public match report that should only be visible to
// logged-in staff (deeper tactical/analytical detail, and the AI chat feature
// which costs money per call). Renders `children` when authed, otherwise a
// neo-brutalist locked placeholder with a link to /admin.
export default function GatedSection({ authed, title, lang = 'en', children }) {
  const t = useT(lang)
  if (authed) return children

  return (
    <div className="border-2 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-8 flex flex-col items-center justify-center text-center gap-3">
      <Lock size={28} strokeWidth={2.5} />
      {title && <h3 className="text-lg font-black uppercase tracking-tight">{title}</h3>}
      <p className="text-xs font-bold uppercase text-gray-500 max-w-sm">{t('gatedSectionMessage')}</p>
      <a
        href="/admin"
        className="border-2 border-black px-4 py-2 font-black uppercase text-xs bg-black text-white hover:bg-mks-green hover:border-mks-green shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 hover:shadow-none transition-all"
      >
        {t('logInToView')}
      </a>
    </div>
  )
}
