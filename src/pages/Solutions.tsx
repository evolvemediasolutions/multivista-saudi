import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { solutionsData as fallbackSolutions, type Solution } from '../data/solutions'
import { getProducts } from '../services/graphql'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import IndustrialChallengeCTA from '../components/ui/IndustrialChallengeCTA'

export default function Solutions() {
  const { locale, dir, t } = useLanguage()
  const [solutions, setSolutions] = useState<Solution[]>(fallbackSolutions)

  useEffect(() => {
    let mounted = true
    getProducts().then((data) => {
      if (mounted && data && data.length > 0) {
        // Keep the 5 core solutions, and merge/append any new products from WordPress
        const merged = [...fallbackSolutions]
        data.forEach((p) => {
          const idx = merged.findIndex((s) => s.slug === p.slug || s.id === p.id)
          if (idx !== -1) {
            merged[idx] = { ...merged[idx], ...p }
          } else {
            merged.push({
              id: p.id,
              slug: p.slug,
              category: p.category as any,
              title: p.title,
              description: p.description,
              features: p.features,
              image: p.image,
              partners: p.partners || [],
            })
          }
        })
        setSolutions(merged)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  const localizedPath = (path: string) => `/${locale}${path === '/' ? '' : path}`

  return (
    <div className="font-sans min-h-screen bg-slate-50">
      {/* Solutions Hero */}
      <div className="pt-28 sm:pt-32 pb-6 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <section className="relative w-full h-[450px] rounded-3xl overflow-hidden bg-slate-900 text-white flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <img
            src="https://images.pexels.com/photos/36176843/pexels-photo-36176843/free-photo-of-industrial-waterfront-view-in-dubai.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
              {locale === 'ar' ? 'الرئيسية / الحلول الصناعية' : 'HOME / INDUSTRIAL SOLUTIONS'}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {locale === 'ar' ? 'حلول هندسية للعمليات الصناعية الحيوية' : 'Solutions That Work'}
            </h1>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
              {locale === 'ar'
                ? 'مجموعة متكاملة من الحلول الهندسية والصناعية المصممة لتلبية متطلبات التطبيقات الحرجة في الأسواق السعودية.'
                : 'A comprehensive suite of engineering and industrial solutions designed to meet the demands of critical applications in Saudi markets.'}
            </p>
          </div>
        </section>
      </div>

      {/* Solutions Showcase List (Image 2 Style) */}
      <section className="py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {solutions.map((sol, idx) => {
          const isEven = idx % 2 === 0
          const rawCat = sol.category
          const categoryStr = typeof rawCat === 'string' ? rawCat : (Array.isArray(rawCat) ? rawCat[0] : 'mechanical')

          return (
            <div
              key={sol.id}
              className={`flex flex-col lg:flex-row items-center gap-12 ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Text Area */}
              <div className="lg:w-1/2 space-y-6">
                <span className="text-xs font-bold text-brand-primary uppercase tracking-wider bg-brand-light px-3 py-1 rounded">
                  {t(`nav.${categoryStr}Category`, categoryStr ? categoryStr.toUpperCase() : 'SOLUTION')}
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900">{sol.title?.[locale] || sol.title?.en || 'Solution'}</h2>
                <p className="text-slate-600 leading-relaxed">{sol.description?.[locale] || sol.description?.en || ''}</p>
                
                {/* Bullet lists */}
                {sol.features?.[locale] && sol.features[locale].length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 text-start">
                    {sol.features[locale].map((feat, fidx) => (
                      <li key={fidx} className="flex items-start gap-2">
                        <span className="text-brand-accent font-bold mt-0.5">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="pt-4 text-start">
                  <Link
                    to={localizedPath(`/solutions/${sol.slug}`)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-brand-secondary hover:bg-brand-primary text-white font-bold rounded-lg transition-colors"
                  >
                    {locale === 'ar' ? 'استكشف الحل' : 'Explore Solution'}
                    {dir === 'rtl' ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </Link>
                </div>
              </div>

              {/* Image Area */}
              <div className="lg:w-1/2 w-full">
                <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                  <img
                    src={sol.image}
                    alt={sol.title[locale]}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* Reusable Challenge CTA */}
      <IndustrialChallengeCTA bgImage="https://images.pexels.com/photos/31006509/pexels-photo-31006509/free-photo-of-dubai-skyline-view-from-sheikh-zayed-road.jpeg?auto=compress&cs=tinysrgb&w=1200" />

    </div>
  )
}
