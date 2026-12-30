export interface Solution {
  id: string
  slug: string
  category: 'automation' | 'mechanical' | 'cooling' | 'materials'
  title: {
    en: string
    ar: string
  }
  description: {
    en: string
    ar: string
  }
  features: {
    en: string[]
    ar: string[]
  }
  image: string
  partners: string[] // Partner IDs associated
}

export const solutionsData: Solution[] = [
  {
    id: 'air-gas-solutions',
    slug: 'air-gas-solutions',
    category: 'mechanical',
    title: {
      en: 'Air & Gas Solutions',
      ar: 'حلول الهواء والغاز'
    },
    description: {
      en: 'Delivering reliable compressed air and gas systems, we provide complete solutions that support critical industrial processes with maximum efficiency and uptime. Our innovative technologies and engineering expertise help industries such as Oil & Gas, Pharmaceuticals, Chemicals, Petrochemicals, and Power Generation achieve sustainable, safe, and dependable operations.',
      ar: 'من خلال تقديم أنظمة موثوقة للهواء والغاز المضغوطين، نوفر حلولاً متكاملة تدعم العمليات الصناعية الحيوية بأعلى كفاءة واستمرارية تشغيل. تساعد تقنياتنا المبتكرة وخبراتنا الهندسية قطاعات مثل النفط والغاز، والأدوية، والكيماويات، والبتروكيماويات، وتوليد الطاقة على تحقيق عمليات مستدامة، آمنة، وموثوقة.'
    },
    features: {
      en: [
        'Oil-Free & Oil-Injected Compressors',
        'Process Gas Compression Packages',
        'Advanced Filtration & Air Treatment Systems',
        'High-Pressure Gas Booster Systems'
      ],
      ar: [
        'ضواغط خالية من الزيت ومحقونة بالزيت',
        'حزم ضغط غاز العمليات المتخصصة',
        'أنظمة تنقية ومعالجة الهواء المتقدمة',
        'أنظمة تعزيز ضغط الغاز العالي'
      ]
    },
    image: 'https://images.pexels.com/photos/36176843/pexels-photo-36176843/free-photo-of-industrial-waterfront-view-in-dubai.jpeg?auto=compress&cs=tinysrgb&w=1000',
    partners: ['kirloskar-pneumatic']
  },
  {
    id: 'refrigeration-solutions',
    slug: 'refrigeration-solutions',
    category: 'cooling',
    title: {
      en: 'Refrigeration Solutions',
      ar: 'حلول التبريد'
    },
    description: {
      en: 'Delivering robust industrial refrigeration, ammonia screw compressor packages, and cold chain infrastructure, we provide high-efficiency temperature control systems engineered for demanding industrial processing, food preservation, chemical plants, and cold logistics.',
      ar: 'من خلال تقديم أنظمة التبريد الصناعي، وحزم ضواغط الأمونيا اللولبية، وبنية سلاسل الإمداد المبردة، نوفر حلولاً موثوقة وعالية الكفاءة للتحكم في درجات الحرارة في العمليات الصناعية ومعالجة الأغذية والمصانع الكيميائية والبتروكيماويات.'
    },
    features: {
      en: [
        'Ammonia & Eco-Refrigerant Screw Compressor Packages',
        'Cold Storage & Turnkey Blast Freezing Logistics',
        'Process Gas Refrigeration & Liquefaction Systems',
        'Evaporative Condensers & Secondary Brine Coolers'
      ],
      ar: [
        'حزم ضواغط لولبية لغاز الأمونيا والمبردات الصديقة للبيئة',
        'مستودعات التخزين البارد وبنية التجميد السريع الجاهزة',
        'تبريد غازات العمليات وأنظمة التبريد للبتروكيماويات',
        'مكثفات تبخيرية ومبردات محاليل ثانوية متقدمة'
      ]
    },
    image: 'https://images.pexels.com/photos/36176840/pexels-photo-36176840/free-photo-of-aerial-view-of-dubai-port-and-cityscape.jpeg?auto=compress&cs=tinysrgb&w=1000',
    partners: ['kirloskar-pneumatic']
  },
  {
    id: 'hvac-solutions',
    slug: 'hvac-solutions',
    category: 'cooling',
    title: {
      en: 'HVAC Solutions',
      ar: 'حلول التكييف'
    },
    description: {
      en: 'Providing advanced water-cooled chillers, air-cooled chillers, and large-scale central HVAC systems, we engineer reliable climate control and process cooling solutions designed for commercial developments, data centers, district cooling, and harsh desert environments.',
      ar: 'من خلال تقديم مبردات المياه ومبردات الهواء المتقدمة، وأنظمة التكييف المركزية واسعة النطاق، نوفر حلولاً موثوقة وعالية الكفاءة للتحكم في المناخ وتبريد العمليات للمجمعات التجارية ومراكز البيانات ومشاريع تبريد المناطق والمستشفيات تحت أصعب الظروف المناخية الصحراوية.'
    },
    features: {
      en: [
        'Water-Cooled & Air-Cooled High-Efficiency Chillers',
        'Magnetic Bearing Oil-Free Centrifugal Chillers',
        'Mission-Critical Data Center Cooling Infrastructure',
        'Industrial Heat Recovery & High-Capacity Heat Pumps'
      ],
      ar: [
        'مبردات صناعية مبردة بالماء والهواء عالية الكفاءة',
        'مبردات طاردة مركزية بمحامل مغناطيسية خالية من الزيت',
        'بنية تبريد متقدمة وموثوقة لمراكز البيانات والمنشآت الحيوية',
        'مضخات حرارية صناعية وأنظمة استرداد الطاقة والحرارة'
      ]
    },
    image: 'https://images.pexels.com/photos/28350360/pexels-photo-28350360/free-photo-of-dubai-marina-dubai-uae.jpeg?auto=compress&cs=tinysrgb&w=1000',
    partners: ['kirloskar-chillers']
  },
  {
    id: 'automation-control',
    slug: 'automation-control',
    category: 'automation',
    title: {
      en: 'Automation & Control Solutions',
      ar: 'حلول الأتمتة والتحكم'
    },
    description: {
      en: 'Delivering intelligent automation, integrated control, and resilient industrial connectivity systems, we provide complete solutions that optimize critical manufacturing and infrastructure operations with maximum uptime, cybersecurity, and productivity.',
      ar: 'من خلال توفير أنظمة تحكم ذكية، وحلول محركات متقدمة، وبنية تحتية موثوقة للاتصالات الصناعية، نقدم حلولاً متكاملة تدعم العمليات التصنيعية والمرافق الحيوية بأعلى كفاءة واستمرارية تشغيل وأمان سيبراني.'
    },
    features: {
      en: [
        'Programmable Logic Controllers (PLCs) & PACs',
        'Variable Frequency Drives (VFDs) & Soft Starters',
        'Stratix Industrial Ethernet Switches & Security',
        'Predictive Condition Monitoring & IoT Telemetry'
      ],
      ar: [
        'أجهزة التحكم المنطقية القابلة للبرمجة (PLC/PAC)',
        'محركات ومغيرات التردد المتغير وأجهزة البدء الناعم',
        'مفاتيح الشبكات الصناعية وأمن أنظمة التحكم',
        'مراقبة حالة المعدات والقياس عن بعد لإنترنت الأشياء'
      ]
    },
    image: 'https://images.pexels.com/photos/31006509/pexels-photo-31006509/free-photo-of-dubai-skyline-view-from-sheikh-zayed-road.jpeg?auto=compress&cs=tinysrgb&w=1000',
    partners: ['rockwell-automation', 'hms-networks', 'prosoft-technology']
  },
  {
    id: 'non-metallic-solutions',
    slug: 'non-metallic-solutions',
    category: 'materials',
    title: {
      en: 'Non Metallic Solution',
      ar: 'حلول المواد غير المعدنية'
    },
    description: {
      en: 'Delivering comprehensive non-metallic, FRP, and GRP composite systems, we provide advanced corrosion-resistant piping, chemical storage tanks, gratings, and structural solutions engineered for harsh industrial and offshore environments.',
      ar: 'من خلال تقديم أنظمة متكاملة من المواد غير المعدنية والبلاستيك المقوى بالألياف والزجاج (FRP/GRP)، نوفر حلولاً متطورة للأنابيب المقاومة للتآكل وخزانات المواد الكيميائية والحواجز والحلول الإنشائية المصممة للبيئات الصناعية والبحرية القاسية.'
    },
    features: {
      en: [
        'FRP & GRP Chemical Process Piping Systems',
        'Above-ground & Underground Storage Tanks',
        'Molded & Pultruded FRP Gratings & Cable Trays',
        'Custom Structural Profiles & Industrial Ladders'
      ],
      ar: [
        'أنظمة أنابيب العمليات الكيميائية من FRP و GRP',
        'خزانات التخزين فوق الأرض وتحت الأرض (UGST)',
        'حواجز شبكية وحوامل كابلات من FRP المقولب والمسحوب',
        'مقاطع هيكلية وسلالم صناعية متطورة ومخصصة'
      ]
    },
    image: 'https://images.pexels.com/photos/19612315/pexels-photo-19612315/free-photo-of-cruise-ships-moored-in-dubai.jpeg?auto=compress&cs=tinysrgb&w=1000',
    partners: ['epp-composites']
  },
  {
    id: 'fire-pump-solutions',
    slug: 'fire-pump-solutions',
    category: 'mechanical',
    title: {
      en: 'Fire Pump Solutions',
      ar: 'حلول مضخات الحريق'
    },
    description: {
      en: 'Delivering world-class FM-Approved and UL-Listed fire pump packages, we provide complete, certified fire protection and emergency water delivery systems engineered to safeguard lives and mission-critical assets across oil & gas, industrial, and high-rise facilities.',
      ar: 'من خلال توفير مجموعات مضخات حريق عالمية المستوى معتمدة من FM ومدرجة في UL، نقدم أنظمة حماية متكاملة وموثوقة لمكافحة الحرائق وإمداد مياه الطوارئ مصممة لحماية الأرواح والأصول الحيوية في منشآت النفط والغاز والمصانع والأبراج الشاهقة.'
    },
    features: {
      en: [
        'Horizontal & Vertical Split-Case Fire Pumps',
        'Vertical Turbine Fire Water Pumps',
        'Engineered Containerized Fire Pump Houses',
        'NFPA 20 Compliant Electric & Diesel Systems'
      ],
      ar: [
        'مضخات حريق أفقية ورأسية ذات غلاف منقسم',
        'مضخات مياه حريق توربينية رأسية',
        'محطات مضخات حريق مسبقة التجهيز داخل حاويات',
        'أنظمة كهربائية وديزل متوافقة مع معيار NFPA 20'
      ]
    },
    image: 'https://images.pexels.com/photos/16494371/pexels-photo-16494371/free-photo-of-worker-with-red-cap-standing-on-rooftop.jpeg?auto=compress&cs=tinysrgb&w=1000',
    partners: ['spp-pumps']
  }
]
