import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { WORLD_MAP_VIEWBOX, WORLD_MAP_DOTS, LOCATION_COORDS } from '../data/worldMapData'

interface LocationInfo {
  id: string
  region: { en: string; ar: string }
  badge?: { en: string; ar: string }
  name: { en: string; ar: string }
  description: { en: string; ar: string }
  tags: { en: string[]; ar: string[] }
}

const LOCATIONS: LocationInfo[] = [
  {
    id: 'saudi-arabia',
    region: { en: 'MIDDLE EAST', ar: 'الشرق الأوسط' },
    badge: { en: 'PRIMARY', ar: 'المركز الرئيسي' },
    name: { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية' },
    description: {
      en: 'Delivering industrial automation, compression, cooling, and engineering solutions across the Kingdom.',
      ar: 'تقديم حلول الأتمتة الصناعية، والضغط، والتبريد، والحلول الهندسية المتكاملة في جميع أنحاء المملكة.'
    },
    tags: {
      en: ['Industrial Solutions', 'Automation & Control', 'Engineering Support'],
      ar: ['الحلول الصناعية', 'الأتمتة والتحكم', 'الدعم الهندسي']
    }
  },
  {
    id: 'uae',
    region: { en: 'MIDDLE EAST', ar: 'الشرق الأوسط' },
    badge: { en: 'REGIONAL', ar: 'مكتب إقليمي' },
    name: { en: 'UAE', ar: 'الإمارات العربية المتحدة' },
    description: {
      en: 'Supporting regional industrial infrastructure, energy, and process engineering projects across the Emirates.',
      ar: 'دعم مشاريع البنية التحتية الصناعية والطاقة وهندسة العمليات الإقليمية في جميع أنحاء الإمارات.'
    },
    tags: {
      en: ['Industrial Solutions', 'Process Cooling', 'Regional Logistics'],
      ar: ['الحلول الصناعية', 'تبريد العمليات', 'اللوجستيات الإقليمية']
    }
  },
  {
    id: 'oman',
    region: { en: 'MIDDLE EAST', ar: 'الشرق الأوسط' },
    badge: { en: 'REGIONAL', ar: 'مكتب إقليمي' },
    name: { en: 'Oman', ar: 'سلطنة عُمان' },
    description: {
      en: 'Providing specialized compression, fire protection, and non-metallic solutions for oil, gas, and utilities.',
      ar: 'توفير حلول الضغط المتخصصة، وأنظمة مكافحة الحرائق، والمواد غير المعدنية لقطاعات النفط والغاز والمرافق.'
    },
    tags: {
      en: ['Oil & Gas', 'Fire Pump Systems', 'Non-Metallic'],
      ar: ['النفط والغاز', 'مضخات الحريق', 'المواد غير المعدنية']
    }
  },
  {
    id: 'india',
    region: { en: 'SOUTH ASIA', ar: 'جنوب آسيا' },
    badge: { en: 'GLOBAL HQ', ar: 'المقر العالمي' },
    name: { en: 'India', ar: 'الهند' },
    description: {
      en: 'Delivering industrial and print solutions across diverse industries and applications.',
      ar: 'تقديم الحلول الصناعية وحلول الطباعة عبر مختلف القطاعات والتطبيقات.'
    },
    tags: {
      en: ['Industrial Solutions', 'Print Solutions'],
      ar: ['الحلول الصناعية', 'حلول الطباعة']
    }
  },
  {
    id: 'kenya',
    region: { en: 'EAST AFRICA', ar: 'شرق أفريقيا' },
    badge: { en: 'REGIONAL', ar: 'مكتب إقليمي' },
    name: { en: 'Kenya', ar: 'كينيا' },
    description: {
      en: 'Serving East African manufacturing, cold chain, and industrial utility operations with dependable technology.',
      ar: 'خدمة قطاعات التصنيع وسلاسل التبريد والمرافق الصناعية في شرق أفريقيا بتقنيات موثوقة.'
    },
    tags: {
      en: ['Industrial Solutions', 'Cold Chain', 'Technical Service'],
      ar: ['الحلول الصناعية', 'سلاسل التبريد', 'الخدمات الفنية']
    }
  },
  {
    id: 'nigeria',
    region: { en: 'WEST AFRICA', ar: 'غرب أفريقيا' },
    badge: { en: 'REGIONAL', ar: 'مكتب إقليمي' },
    name: { en: 'Nigeria', ar: 'نيجيريا' },
    description: {
      en: 'Enabling energy, process automation, and industrial equipment reliability across West African markets.',
      ar: 'تمكين قطاعات الطاقة وأتمتة العمليات وموثوقية المعدات الصناعية في أسواق غرب أفريقيا.'
    },
    tags: {
      en: ['Energy & Process', 'Industrial Solutions'],
      ar: ['الطاقة والعمليات', 'الحلول الصناعية']
    }
  }
]

const PRIMARY_HUB = LOCATION_COORDS['saudi-arabia']

function getCurvedArcPath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const mx = (from.x + to.x) / 2
  const my = (from.y + to.y) / 2
  const dist = Math.hypot(to.x - from.x, to.y - from.y)
  const lift = Math.max(2.2, dist * 0.24)
  return `M ${from.x} ${from.y} Q ${mx} ${my - lift} ${to.x} ${to.y}`
}

export default function GlobalPresenceMap() {
  const { locale, dir } = useLanguage()
  const [activeId, setActiveId] = useState<string>('saudi-arabia')

  const activeLocation = LOCATIONS.find((l) => l.id === activeId) || LOCATIONS[0]
  const localizedPath = (path: string) => `/${locale}${path === '/' ? '' : path}`

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#0b3b22] via-[#187645] to-[#1e8851] text-white pt-14 sm:pt-20 pb-8 sm:pb-12 font-sans"
      dir={dir}
    >
      {/* Subtle radial highlight over the Saudi Arabia / Middle East hub */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 63% 62%, rgba(255,255,255,0.22) 0%, rgba(24,118,69,0) 50%)'
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header + Floating Active Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Content & Country Selector Pills */}
          <div className="lg:col-span-7 space-y-5 text-start">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-emerald-100/90 block">
              {locale === 'ar' ? 'حضورنا الدولي' : 'OUR PRESENCE'}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12] text-white">
              {locale === 'ar'
                ? 'حضور دولي. خبرة إقليمية'
                : 'International Reach. Regional Expertise'}
            </h2>

            <p className="text-emerald-50/90 text-sm sm:text-base leading-relaxed max-w-xl">
              {locale === 'ar'
                ? 'بعملياتنا الممتدة عبر المملكة العربية السعودية والشرق الأوسط والهند وأفريقيا، تخدم ملتي فيستا أسواقاً صناعية متنوعة من خلال المعرفة المحلية والشراكات الراسخة والقدرات الهندسية المتخصصة.'
                : 'With operations across Saudi Arabia, the Middle East, India, and Africa, Multivista serves diverse industrial markets through local knowledge, established partnerships and specialized technical capabilities.'}
            </p>

            {/* Interactive Country Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {LOCATIONS.map((loc) => {
                const isActive = loc.id === activeId
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setActiveId(loc.id)}
                    onMouseEnter={() => setActiveId(loc.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-white text-brand-secondary font-bold shadow-md scale-[1.03]'
                        : 'border border-white/40 text-white/95 hover:bg-white/15 hover:border-white/70 font-medium'
                    }`}
                  >
                    {loc.name[locale]}
                  </button>
                )
              })}
            </div>

            {/* Explore CTA Button */}
            <div className="pt-2">
              <Link
                to={localizedPath('/contact')}
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-brand-secondary hover:bg-brand-light font-bold text-xs sm:text-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
              >
                {locale === 'ar' ? 'استكشف مواقعنا' : 'Explore Our Locations'}
              </Link>
            </div>
          </div>

          {/* Right Floating Location Detail Card */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              key={activeLocation.id}
              className="w-full max-w-md bg-white text-slate-900 rounded-2xl p-5 sm:p-6 shadow-2xl border border-white/30 text-start animate-fade-in"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-primary animate-pulse" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-brand-primary">
                    {activeLocation.region[locale]}
                  </span>
                </div>
                {activeLocation.badge && (
                  <span className="px-2.5 py-0.5 rounded-md bg-brand-light text-brand-secondary text-[10px] font-bold uppercase tracking-wider border border-brand-primary/15">
                    {activeLocation.badge[locale]}
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
                {activeLocation.name[locale]}
              </h3>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                {activeLocation.description[locale]}
              </p>

              <div className="flex flex-wrap gap-2">
                {activeLocation.tags[locale].map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Dotted World Map (always LTR for geographic accuracy) */}
        <div className="relative mt-6 sm:mt-8 -mx-2 sm:mx-0 select-none" dir="ltr">
          <svg
            viewBox={WORLD_MAP_VIEWBOX}
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label="Global Presence World Map"
          >
            {/* World Continent Dots */}
            <g fill="#ffffff" fillOpacity="0.68">
              {WORLD_MAP_DOTS.map(([x, y], idx) => (
                <circle key={idx} cx={x} cy={y} r="0.33" />
              ))}
            </g>

            {/* Curved Dashed Arcs from Saudi Arabia (Primary Hub) to Regional Locations */}
            <g fill="none">
              {LOCATIONS.filter((l) => l.id !== 'saudi-arabia').map((loc) => {
                const target = LOCATION_COORDS[loc.id]
                if (!target) return null
                const isSelected = loc.id === activeId
                return (
                  <path
                    key={loc.id}
                    d={getCurvedArcPath(PRIMARY_HUB, target)}
                    stroke="#ffffff"
                    strokeOpacity={isSelected ? 0.95 : 0.45}
                    strokeWidth={isSelected ? 0.35 : 0.22}
                    strokeDasharray="0.9 0.8"
                    className="transition-all duration-300"
                  />
                )
              })}
            </g>

            {/* Interactive Country Pins */}
            {LOCATIONS.map((loc) => {
              const coord = LOCATION_COORDS[loc.id]
              if (!coord) return null
              const isActive = loc.id === activeId
              const isPrimary = loc.id === 'saudi-arabia'

              return (
                <g
                  key={loc.id}
                  transform={`translate(${coord.x}, ${coord.y})`}
                  onClick={() => setActiveId(loc.id)}
                  onMouseEnter={() => setActiveId(loc.id)}
                  className="cursor-pointer"
                >
                  {/* Invisible larger hit target for easy touch/click */}
                  <circle r="2.2" fill="transparent" />

                  {/* Active or Primary outer halo */}
                  {(isActive || isPrimary) && (
                    <circle
                      r={isActive ? 1.55 : 1.15}
                      fill="#ffffff"
                      fillOpacity={isActive ? 0.28 : 0.16}
                    />
                  )}

                  {/* Outer white ring */}
                  <circle
                    r={isActive ? 0.95 : isPrimary ? 0.8 : 0.65}
                    fill={isActive ? '#0c3f24' : '#ffffff'}
                    stroke="#ffffff"
                    strokeWidth={isActive ? 0.32 : 0.2}
                  />

                  {/* Center dot */}
                  <circle
                    r={isActive ? 0.38 : 0.28}
                    fill={isActive ? '#ffffff' : '#187645'}
                  />

                  {/* Active Country Pill Label below pin */}
                  {isActive && (
                    <g transform="translate(0, 2.35)">
                      <rect
                        x={loc.name[locale].length > 10 ? -6.5 : -3.8}
                        y="-1.05"
                        width={loc.name[locale].length > 10 ? 13 : 7.6}
                        height="2.1"
                        rx="0.6"
                        fill="#0a2e1b"
                        fillOpacity="0.92"
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#ffffff"
                        fontSize="1.15"
                        fontWeight="600"
                        style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                      >
                        {loc.name[locale]}
                      </text>
                    </g>
                  )}
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    </section>
  )
}
