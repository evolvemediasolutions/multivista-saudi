import { useLanguage } from '../context/LanguageContext'
import CurrentOpeningsSection from '../components/ui/CurrentOpeningsSection'

export default function Careers() {
  const { locale } = useLanguage()
  return (
    <div className="font-sans min-h-screen bg-slate-50">
      <div className="pt-28 sm:pt-32 pb-6 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <section className="relative w-full h-[380px] sm:h-[420px] rounded-3xl overflow-hidden bg-slate-950 text-white flex items-center justify-center shadow-xl">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="https://images.pexels.com/photos/8939107/pexels-photo-8939107.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              {locale === 'ar' ? 'الرئيسية / الوظائف' : 'HOME / CAREERS'}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              {locale === 'ar' ? 'انضم إلى فريق 3T السعودية' : 'Careers at 3T Saudi'}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              {locale === 'ar'
                ? 'ابنِ مسيرتك المهنية مع رواد الحلول الهندسية والأتمتة الصناعية في المملكة العربية السعودية.'
                : 'Build your career with leaders in engineering solutions, automation, and industrial technology across Saudi Arabia.'}
            </p>
          </div>
        </section>
      </div>

      {/* Current Openings Section */}
      <CurrentOpeningsSection />
    </div>
  )
}
