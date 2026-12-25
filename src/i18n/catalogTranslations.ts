import type { Product } from '../data/catalog';
import type { Language } from './translations';

interface ProductTranslation {
  name: string;
  spec: string;
  coverage?: string;
  minWholesale: string;
}

const PRODUCT_TRANSLATIONS: Record<string, { ky: ProductTranslation; en: ProductTranslation }> = {
  cement: {
    ky: {
      name: 'Цемент',
      spec: 'Каптарда, маркасын жана салмагын тактаңыз',
      minWholesale: 'көлөмүн тактаңыз',
    },
    en: {
      name: 'Cement',
      spec: 'In bags, please ask about grade and weight',
      minWholesale: 'ask for volume',
    },
  },
  'cem-400': {
    ky: {
      name: 'Цемент М400 (50 кг)',
      spec: 'Портландцемент ПЦ 400-Д20, кап 50 кг',
      coverage: '≈ 1 кап 0,16 м³ М200 бетонго жетет',
      minWholesale: '40 каптан баштап',
    },
    en: {
      name: 'Portland Cement M400 (50 kg)',
      spec: 'PC 400-D20 structural cement, 50 kg bag',
      coverage: '≈ 1 bag per 0.16 m³ of M200 concrete',
      minWholesale: 'from 40 bags',
    },
  },
  'cem-500': {
    ky: {
      name: 'Цемент М500 (50 кг)',
      spec: 'Портландцемент ПЦ 500-Д0, кап 50 кг',
      coverage: '≈ 1 кап 0,18 м³ М250 бетонго жетет',
      minWholesale: '40 каптан баштап',
    },
    en: {
      name: 'Portland Cement M500 (50 kg)',
      spec: 'High-strength PC 500-D0 cement, 50 kg bag',
      coverage: '≈ 1 bag per 0.18 m³ of M250 concrete',
      minWholesale: 'from 40 bags',
    },
  },
  peskoblok: {
    ky: {
      name: 'Дубал кум-блогу (пескоблок)',
      spec: '390×190×188 мм, көңдөйлүү, М75',
      coverage: '≈ 1 м² кыноого 12,5 даана',
      minWholesale: '200 даанадан баштап',
    },
    en: {
      name: 'Concrete Wall Block',
      spec: '390×190×188 mm, hollow core, M75',
      coverage: '≈ 12.5 pcs per 1 m² of masonry',
      minWholesale: 'from 200 pcs',
    },
  },
  'brick-red': {
    ky: {
      name: 'Кызыл керамикалык кирпич',
      spec: '250×120×65 мм, бүтүн М125',
      coverage: '≈ жарым кирпич 1 м²ге 51 даана',
      minWholesale: '500 даанадан баштап',
    },
    en: {
      name: 'Red Clay Solid Brick',
      spec: '250×120×65 mm, solid M125',
      coverage: '≈ 51 pcs per 1 m² (half-brick wall)',
      minWholesale: 'from 500 pcs',
    },
  },
  'rebar-8': {
    ky: {
      name: 'Быдырлуу арматура 8 мм',
      spec: 'А500С болот, узундугу 6 м (≈ 2,37 кг)',
      minWholesale: '50 даанадан баштап',
    },
    en: {
      name: 'Ribbed Steel Rebar 8 mm',
      spec: 'A500S steel, 6 m bar (≈ 2.37 kg)',
      minWholesale: 'from 50 pcs',
    },
  },
  'rebar-10': {
    ky: {
      name: 'Быдырлуу арматура 10 мм',
      spec: 'А500С болот, узундугу 6 м (≈ 3,7 кг)',
      minWholesale: '50 даанадан баштап',
    },
    en: {
      name: 'Ribbed Steel Rebar 10 mm',
      spec: 'A500S steel, 6 m bar (≈ 3.7 kg)',
      minWholesale: 'from 50 pcs',
    },
  },
  'rebar-12': {
    ky: {
      name: 'Быдырлуу арматура 12 мм',
      spec: 'А500С болот, узундугу 6 м (≈ 5,33 кг)',
      minWholesale: '40 даанадан баштап',
    },
    en: {
      name: 'Ribbed Steel Rebar 12 mm',
      spec: 'A500S steel, 6 m bar (≈ 5.33 kg)',
      minWholesale: 'from 40 pcs',
    },
  },
  'katanka-65': {
    ky: {
      name: 'Болот зым (катанка) 6,5 мм',
      spec: 'Ысык ийилген зым, түрмөк жана кесилген',
      coverage: '≈ 1 кг да 3,8 м',
      minWholesale: '100 кг-дан баштап',
    },
    en: {
      name: 'Steel Wire Rod 6.5 mm',
      spec: 'Hot-rolled steel wire, coil or cut',
      coverage: '≈ 3.8 m per 1 kg',
      minWholesale: 'from 100 kg',
    },
  },
  'profnastil-s21': {
    ky: {
      name: 'Профнастил С-21 цинктелген',
      spec: 'Калыңдыгы 0,45 мм, чатыр жана тосмо үчүн',
      minWholesale: '50 м²-ден баштап',
    },
    en: {
      name: 'Galvanized Corrugated Sheet S-21',
      spec: '0.45 mm thickness, for roofing & fencing',
      minWholesale: 'from 50 m²',
    },
  },
  'osb-9': {
    ky: {
      name: 'OSB-плита 9 мм (ОСП-3)',
      spec: '2500×1250 мм (3,125 м²), нымга туруктуу',
      coverage: '1 барак = 3,125 м²',
      minWholesale: '20 даанадан баштап',
    },
    en: {
      name: 'OSB-3 Board 9 mm',
      spec: '2500×1250 mm (3.125 m²), moisture-resistant',
      coverage: '1 sheet = 3.125 m²',
      minWholesale: 'from 20 pcs',
    },
  },
  'osb-12': {
    ky: {
      name: 'OSB-плита 12 мм (ОСП-3)',
      spec: '2500×1250 мм (3,125 м²), нымга туруктуу',
      coverage: '1 барак = 3,125 м²',
      minWholesale: '20 даанадан баштап',
    },
    en: {
      name: 'OSB-3 Board 12 mm',
      spec: '2500×1250 mm (3.125 m²), moisture-resistant',
      coverage: '1 sheet = 3.125 m²',
      minWholesale: 'from 20 pcs',
    },
  },
  'plywood-10': {
    ky: {
      name: 'Кайың фанерасы ФК 10 мм',
      spec: '1525×1525 мм (2,32 м²), 3/4 сорт',
      coverage: '1 барак = 2,32 м²',
      minWholesale: '15 даанадан баштап',
    },
    en: {
      name: 'Birch Plywood FK 10 mm',
      spec: '1525×1525 mm (2.32 m²), grade 3/4',
      coverage: '1 sheet = 2.32 m²',
      minWholesale: 'from 15 pcs',
    },
  },
  'board-25x150': {
    ky: {
      name: 'Кырылма тактай 25×150×6000 мм',
      spec: 'Карагай, 1-сорт, көлөмү 0,0225 м³',
      coverage: '1 м³ ичинде 44 даана',
      minWholesale: '30 даанадан баштап',
    },
    en: {
      name: 'Edged Pine Plank 25×150×6000 mm',
      spec: 'Pine, grade 1, volume 0.0225 m³',
      coverage: '44 pcs per 1 m³',
      minWholesale: 'from 30 pcs',
    },
  },
  'beam-100x100': {
    ky: {
      name: 'Курулуш устуну (брус) 100×100×6000 мм',
      spec: 'Ийне жалбырактуу жыгач, көлөмү 0,06 м³',
      coverage: '1 м³ ичинде 16,6 даана',
      minWholesale: '15 даанадан баштап',
    },
    en: {
      name: 'Timber Beam 100×100×6000 mm',
      spec: 'Softwood structural timber, 0.06 m³',
      coverage: '16.6 pcs per 1 m³',
      minWholesale: 'from 15 pcs',
    },
  },
  'gkl-std': {
    ky: {
      name: 'Кадимки гипсокартон (ГКЛ) 12,5 мм',
      spec: '2500×1200 мм (3 м²), дубал үчүн',
      coverage: '1 барак = 3 м²',
      minWholesale: '25 даанадан баштап',
    },
    en: {
      name: 'Standard Drywall (GKL) 12.5 mm',
      spec: '2500×1200 mm (3 m²), wall board',
      coverage: '1 sheet = 3 m²',
      minWholesale: 'from 25 pcs',
    },
  },
  'gklv-moist': {
    ky: {
      name: 'Нымга туруктуу гипсокартон (ГКЛВ) 12,5 мм',
      spec: '2500×1200 мм (3 м²), жуунучу бөлмө жана ашкана үчүн',
      coverage: '1 барак = 3 м²',
      minWholesale: '20 даанадан баштап',
    },
    en: {
      name: 'Moisture-Resistant Drywall 12.5 mm',
      spec: '2500×1200 mm (3 m²), for bathrooms & kitchens',
      coverage: '1 sheet = 3 m²',
      minWholesale: 'from 20 pcs',
    },
  },
  'profile-cd': {
    ky: {
      name: 'Гипсокартон профили CD 60×27',
      spec: 'Цинктелген, узундугу 3 м, калыңдыгы 0,45 мм',
      coverage: '≈ 1 м²ге 2,5–3 м профиль',
      minWholesale: '40 даанадан баштап',
    },
    en: {
      name: 'Drywall Steel Profile CD 60×27',
      spec: 'Galvanized, 3 m length, 0.45 mm thick',
      coverage: '≈ 2.5–3 m per 1 m²',
      minWholesale: 'from 40 pcs',
    },
  },
  'minvata-50': {
    ky: {
      name: 'Минвата жылуулагыч 50 мм (рулон)',
      spec: '1200×12500 мм, рулон аянты 15 м²',
      coverage: '1 рулон = 15 м² (50 мм 1 кат)',
      minWholesale: '10 рулондон баштап',
    },
    en: {
      name: 'Mineral Wool Insulation 50 mm (Roll)',
      spec: '1200×12500 mm, 15 m² per roll',
      coverage: '1 roll = 15 m² (single 50 mm layer)',
      minWholesale: 'from 10 rolls',
    },
  },
  'penoplex-50': {
    ky: {
      name: 'Пеноплекс (ЭППС) жылуулагыч 50 мм',
      spec: '1185×585 мм (0,69 м²), L-кыры',
      coverage: '1 барак = 0,69 м² (1 м²ге 1,45 барак)',
      minWholesale: '30 даанадан баштап',
    },
    en: {
      name: 'Extruded Polystyrene (XPS) 50 mm',
      spec: '1185×585 mm (0.69 m²), stepped edge',
      coverage: '1 board = 0.69 m² (1.45 boards per m²)',
      minWholesale: 'from 30 pcs',
    },
  },
  'penoplast-50': {
    ky: {
      name: 'Пенопласт ПСБ-С 25, 50 мм',
      spec: '1000×1000 мм (1 м²), фасад үчүн',
      coverage: '1 барак = 1 м²',
      minWholesale: '40 даанадан баштап',
    },
    en: {
      name: 'EPS Foam Board PSB-S 25, 50 mm',
      spec: '1000×1000 mm (1 m²), facade grade',
      coverage: '1 board = 1 m²',
      minWholesale: 'from 40 pcs',
    },
  },
  'ruberoid-350': {
    ky: {
      name: 'Рубероид РКП-350 (15 м²)',
      spec: 'Туурасы 1 м, узундугу 15 м, гидроизоляция',
      coverage: '1 рулон ≈ 13,5 м² (жабыштыруу менен)',
      minWholesale: '10 рулондон баштап',
    },
    en: {
      name: 'Roofing Felt Ruberoid RKP-350 (15 m²)',
      spec: '1 m × 15 m roll, waterproofing membrane',
      coverage: '1 roll ≈ 13.5 m² with overlap',
      minWholesale: 'from 10 rolls',
    },
  },
  'plaster-gypsum': {
    ky: {
      name: 'Гипс шыбагы (30 кг)',
      spec: 'Ички иштер үчүн, катмары 5–50 мм',
      coverage: '≈ 10 мм катмарда 8,5 кг/м² (1 каптан 3,5 м²)',
      minWholesale: '30 каптан баштап',
    },
    en: {
      name: 'Gypsum Plaster (30 kg)',
      spec: 'Interior wall plaster, 5–50 mm layer',
      coverage: '≈ 8.5 kg/m² at 10 mm (3.5 m² per bag)',
      minWholesale: 'from 30 bags',
    },
  },
  'plaster-cement': {
    ky: {
      name: 'Цемент шыбагы (25 кг)',
      spec: 'Фасад жана нымдуу бөлмөлөр үчүн',
      coverage: '≈ 10 мм катмарда 15 кг/м² (1 каптан 1,6 м²)',
      minWholesale: '30 каптан баштап',
    },
    en: {
      name: 'Cement Plaster (25 kg)',
      spec: 'Exterior facades & damp rooms',
      coverage: '≈ 15 kg/m² at 10 mm (1.6 m² per bag)',
      minWholesale: 'from 30 bags',
    },
  },
  'putty-start': {
    ky: {
      name: 'Старт шпаклёвка (25 кг)',
      spec: 'Гипстүү тегиздөөчү, 15 мм чейин',
      coverage: '≈ 1 мм катмарда 1,1 кг/м²',
      minWholesale: '25 каптан баштап',
    },
    en: {
      name: 'Base Coat Putty (25 kg)',
      spec: 'Gypsum leveling putty, up to 15 mm',
      coverage: '≈ 1.1 kg/m² per 1 mm layer',
      minWholesale: 'from 25 bags',
    },
  },
  'putty-finish': {
    ky: {
      name: 'Финиш шпаклёвка (20 кг)',
      spec: 'Ак супер-жылмакай, обои жана боёк алдында',
      coverage: '≈ 1 мм катмарда 0,9 кг/м² (1 каптан ≈ 20 м²)',
      minWholesale: '25 каптан баштап',
    },
    en: {
      name: 'Finish Coat Putty (20 kg)',
      spec: 'Ultra-smooth white, ready for paint/wallpaper',
      coverage: '≈ 0.9 kg/m² at 1 mm (≈ 20 m² per bag)',
      minWholesale: 'from 25 bags',
    },
  },
  'tile-glue-std': {
    ky: {
      name: 'Кафель желими стандарттык (25 кг)',
      spec: 'Керамикалык плитка үчүн, ички иштер',
      coverage: '≈ 4–5 кг/м² (1 каптан 5–6 м²)',
      minWholesale: '30 каптан баштап',
    },
    en: {
      name: 'Standard Tile Adhesive (25 kg)',
      spec: 'For ceramic wall & floor tiles, indoor',
      coverage: '≈ 4–5 kg/m² (5–6 m² per bag)',
      minWholesale: 'from 30 bags',
    },
  },
  'tile-glue-strong': {
    ky: {
      name: 'Кафель желими күчөтүлгөн (25 кг)',
      spec: 'Керамогранит, жылуу пол жана фасад үчүн',
      coverage: '≈ 5 кг/м² (1 каптан 5 м²)',
      minWholesale: '25 каптан баштап',
    },
    en: {
      name: 'Heavy-Duty Tile Adhesive (25 kg)',
      spec: 'For porcelain stoneware, heated floors & facades',
      coverage: '≈ 5 kg/m² (5 m² per bag)',
      minWholesale: 'from 25 bags',
    },
  },
  'grout-white': {
    ky: {
      name: 'Жик толтургуч (затирка) нымга туруктуу',
      spec: 'Жик 1–6 мм, 2 кг (ак/боз/беж)',
      coverage: '≈ 0,3–0,5 кг/м² плиткага',
      minWholesale: '20 кг-дан баштап',
    },
    en: {
      name: 'Waterproof Tile Grout',
      spec: '1–6 mm joints, 2 kg pack (white/gray/beige)',
      coverage: '≈ 0.3–0.5 kg/m² of tile',
      minWholesale: 'from 20 kg',
    },
  },
  'self-leveling-floor': {
    ky: {
      name: 'Өзү тегизделүүчү пол (наливной пол, 25 кг)',
      spec: 'Өзү тегизделет, катмары 3–30 мм',
      coverage: '≈ 10 мм катмарда 15 кг/м²',
      minWholesale: '25 каптан баштап',
    },
    en: {
      name: 'Self-Leveling Floor Compound (25 kg)',
      spec: 'Self-smoothing screed, 3–30 mm layer',
      coverage: '≈ 15 kg/m² at 10 mm',
      minWholesale: 'from 25 bags',
    },
  },
  'mounting-mix': {
    ky: {
      name: 'Гипс монтаж аралашмасы (25 кг)',
      spec: 'ГКЛ жана гипс плиталарын жабыштыруу үчүн',
      coverage: '≈ ГКЛ орнотууда 5 кг/м²',
      minWholesale: '20 каптан баштап',
    },
    en: {
      name: 'Gypsum Mounting Adhesive (25 kg)',
      spec: 'For bonding drywall & gypsum partition blocks',
      coverage: '≈ 5 kg/m² for drywall mounting',
      minWholesale: 'from 20 bags',
    },
  },
  'masonry-mortar': {
    ky: {
      name: 'Кыноо эритмеси М150 (25 кг)',
      spec: 'Универсалдуу цемент-кум аралашмасы',
      coverage: '≈ 10 мм катмарда 18 кг/м²',
      minWholesale: '40 каптан баштап',
    },
    en: {
      name: 'Masonry Mortar M150 (25 kg)',
      spec: 'Universal cement-sand dry mix',
      coverage: '≈ 18 kg/m² at 10 mm',
      minWholesale: 'from 40 bags',
    },
  },
  'alabaster-5': {
    ky: {
      name: 'Курулуш алебастры Г-5 (5 кг)',
      spec: 'Тез катуучу, электр монтаж иштерине',
      minWholesale: '20 каптан баштап',
    },
    en: {
      name: 'Construction Alabaster G-5 (5 kg)',
      spec: 'Fast-setting gypsum for electrical & repairs',
      minWholesale: 'from 20 bags',
    },
  },
  'laminate-32': {
    ky: {
      name: 'Ламинат 32-класс, 8 мм (Эмен)',
      spec: 'Кулпулуу биригүү, фаскалуу, таңгакта 2,13 м²',
      coverage: 'Сунушталган запас +7–10%',
      minWholesale: '30 м²-ден баштап',
    },
    en: {
      name: 'Laminate Flooring AC4/32, 8 mm (Oak)',
      spec: 'Click-lock V-groove planks, 2.13 m²/pack',
      coverage: 'Recommended waste margin +7–10%',
      minWholesale: 'from 30 m²',
    },
  },
  'linoleum-semi': {
    ky: {
      name: 'Линолеум жарым коммерциялык',
      spec: 'Калыңдыгы 3 мм, коргоочу катмары 0,4 мм, туурасы 3 м',
      minWholesale: '30 м²-ден баштап',
    },
    en: {
      name: 'Semi-Commercial Vinyl Flooring',
      spec: '3 mm thick, 0.4 mm wear layer, 3 m width',
      minWholesale: 'from 30 m²',
    },
  },
  'plinth-pvc': {
    ky: {
      name: 'Кабель-каналдуу ПВХ плинтус',
      spec: 'Узундугу 2,5 м, бийиктиги 60 мм, жумшак чет',
      coverage: '1 даана = 2,5 узундук м',
      minWholesale: '20 даанадан баштап',
    },
    en: {
      name: 'PVC Skirting Board with Cable Channel',
      spec: '2.5 m length, 60 mm height, soft edge',
      coverage: '1 pc = 2.5 linear m',
      minWholesale: 'from 20 pcs',
    },
  },
  'threshold-alu': {
    ky: {
      name: 'Алюминий босого (порожек) 0,9 м',
      spec: 'Туурасы 30 мм, аноддолгон, жашыруун бекиткич',
      minWholesale: '15 даанадан баштап',
    },
    en: {
      name: 'Aluminum Floor Transition Strip 0.9 m',
      spec: '30 mm wide, anodized, concealed fasteners',
      minWholesale: 'from 15 pcs',
    },
  },
  'wallpaper-vinyl': {
    ky: {
      name: 'Винил обои (1,06×10 м)',
      spec: 'Флизелин негизиндеги ысык басуу',
      coverage: '1 рулон ≈ 10 м² (2,7 м бийиктикте 3–4 тилке)',
      minWholesale: '8 рулондон баштап',
    },
    en: {
      name: 'Vinyl Wallpaper (1.06×10 m)',
      spec: 'Hot-embossed on non-woven backing',
      coverage: '1 roll ≈ 10 m² (3–4 strips at 2.7 m height)',
      minWholesale: 'from 8 rolls',
    },
  },
  'wallpaper-fliz': {
    ky: {
      name: 'Флизелин обои (1,06×10 м)',
      spec: 'Дем алуучу текстуралуу, ачык түстөр',
      coverage: '1 рулон ≈ 10 м²',
      minWholesale: '8 рулондон баштап',
    },
    en: {
      name: 'Non-Woven Textured Wallpaper (1.06×10 m)',
      spec: 'Breathable relief texture, neutral shades',
      coverage: '1 roll ≈ 10 m²',
      minWholesale: 'from 8 rolls',
    },
  },
  'wallpaper-paintable': {
    ky: {
      name: 'Боёочу обои (1,06×25 м)',
      spec: 'Тыгыз флизелин, 6 жолуга чейин боёлот',
      coverage: '1 рулон ≈ 25 м²',
      minWholesale: '6 рулондон баштап',
    },
    en: {
      name: 'Paintable Wallpaper (1.06×25 m)',
      spec: 'Heavy non-woven, up to 6 repaints',
      coverage: '1 roll ≈ 25 m²',
      minWholesale: 'from 6 rolls',
    },
  },
  'ceramic-tile': {
    ky: {
      name: 'Керамикалык плитка (300×600 мм)',
      spec: 'Күңүрт таш текстурасы, дубал жана жуунучу бөлмө үчүн',
      coverage: '1 м²ге 5,55 даана (+10% запас сунушталат)',
      minWholesale: '25 м²-ден баштап',
    },
    en: {
      name: 'Ceramic Wall Tile (300×600 mm)',
      spec: 'Matte stone texture, for bathrooms & walls',
      coverage: '5.55 pcs/m² (+10% margin recommended)',
      minWholesale: 'from 25 m²',
    },
  },
  'pvc-panel': {
    ky: {
      name: 'ПВХ пластик панели (250×2700 мм)',
      spec: 'Нымга туруктуу, ак күңүрт / мрамор түстө',
      coverage: '1 панель = 0,675 м²',
      minWholesale: '20 даанадан баштап',
    },
    en: {
      name: 'PVC Wall Panel (250×2700 mm)',
      spec: 'Waterproof, matte white / marble finish',
      coverage: '1 panel = 0.675 m²',
      minWholesale: 'from 20 pcs',
    },
  },
  'ceiling-tile': {
    ky: {
      name: 'Шып плиткасы (500×500 мм)',
      spec: 'Экструзияланган полистирол, жиксиз',
      coverage: '1 м²ге 4 даана',
      minWholesale: '40 даанадан баштап',
    },
    en: {
      name: 'Ceiling Tile (500×500 mm)',
      spec: 'Extruded polystyrene, seamless edge',
      coverage: '4 pcs per 1 m²',
      minWholesale: 'from 40 pcs',
    },
  },
  'corner-bead': {
    ky: {
      name: 'Тешиктүү шыбак бурчтугу',
      spec: 'Алюминий / цинктелген, узундугу 3 м',
      minWholesale: '30 даанадан баштап',
    },
    en: {
      name: 'Perforated Plaster Corner Bead',
      spec: 'Aluminum / galvanized, 3 m length',
      minWholesale: 'from 30 pcs',
    },
  },
  'beacon-6mm': {
    ky: {
      name: 'Шыбак маягы 6 мм (3 м)',
      spec: 'Цинктелген болот, дубалды тегиздөө үчүн',
      coverage: '≈ дубал туурасынан ар 1,2–1,5 м сайын 1 даана',
      minWholesale: '40 даанадан баштап',
    },
    en: {
      name: 'Plastering Screed Rail 6 mm (3 m)',
      spec: 'Galvanized steel guide for leveling walls',
      coverage: '≈ 1 rail per 1.2–1.5 m wall width',
      minWholesale: 'from 40 pcs',
    },
  },
  serpyanka: {
    ky: {
      name: 'Өзү жабышуучу серпянка 50 мм × 45 м',
      spec: 'Гипсокартон жиктерин бекемдөө үчүн',
      minWholesale: '15 рулондон баштап',
    },
    en: {
      name: 'Self-Adhesive Fiberglass Tape 50 mm × 45 m',
      spec: 'For reinforcing drywall seams',
      minWholesale: 'from 15 rolls',
    },
  },
  'paint-mesh': {
    ky: {
      name: 'Шыбак-боёк тору 5×5 мм (50 м²)',
      spec: 'Айнек булалуу фасад тору 145 г/м², 1×50 м',
      coverage: '1 рулон ≈ 45 м² (жабыштыруу менен)',
      minWholesale: '5 рулондон баштап',
    },
    en: {
      name: 'Fiberglass Plaster Mesh 5×5 mm (50 m²)',
      spec: 'Alkali-resistant 145 g/m², 1×50 m roll',
      coverage: '1 roll ≈ 45 m² with overlap',
      minWholesale: 'from 5 rolls',
    },
  },
  'paint-interior': {
    ky: {
      name: 'Интерьердик суу-эмульсиялык боёк',
      spec: 'Күңүрт ак, жуулучу (3 л, 10 л челек)',
      coverage: '≈ 1 л 1 катка 7–8 м² (2 катка 4 м²)',
      minWholesale: '30 л-ден баштап',
    },
    en: {
      name: 'Interior Water-Based Emulsion Paint',
      spec: 'Matte white, washable (3 L, 10 L buckets)',
      coverage: '≈ 1 L per 7–8 m² (1 coat) / 4 m² (2 coats)',
      minWholesale: 'from 30 L',
    },
  },
  'paint-facade': {
    ky: {
      name: 'Фасаддык суу-эмульсиялык боёк',
      spec: 'Аба ырайына туруктуу акрил, ак',
      coverage: '≈ 1 л 1 катка 6–7 м²',
      minWholesale: '30 л-ден баштап',
    },
    en: {
      name: 'Exterior Facade Acrylic Paint',
      spec: 'Weather-resistant matte white',
      coverage: '≈ 1 L per 6–7 m² (1 coat)',
      minWholesale: 'from 30 L',
    },
  },
  'enamel-pf115': {
    ky: {
      name: 'Эмаль ПФ-115 (ак / түстүү)',
      spec: 'Алкиддик, темир жана жыгач үчүн, 0,9 / 2,7 кг',
      coverage: '≈ 1 катка 0,15 кг/м²',
      minWholesale: '20 кг-дан баштап',
    },
    en: {
      name: 'Alkyd Enamel PF-115 (White / Colors)',
      spec: 'For metal & wood, 0.9 kg and 2.7 kg tins',
      coverage: '≈ 0.15 kg/m² per coat',
      minWholesale: 'from 20 kg',
    },
  },
  'primer-deep': {
    ky: {
      name: 'Терең сиңүүчү грунтовка',
      spec: 'Акрил бекемдөөчү, 5 л жана 10 л канистр',
      coverage: '≈ 1 л 8–10 м²ге жетет',
      minWholesale: '50 л-ден баштап',
    },
    en: {
      name: 'Deep Penetration Acrylic Primer',
      spec: 'Consolidating primer, 5 L & 10 L jugs',
      coverage: '≈ 1 L per 8–10 m²',
      minWholesale: 'from 50 L',
    },
  },
  betonokontakt: {
    ky: {
      name: 'Кварц кумдуу бетоноконтакт',
      spec: 'Шыбак алдында жылмакай бетон үчүн',
      coverage: '≈ 0,3 кг/м²',
      minWholesale: '45 кг-дан баштап',
    },
    en: {
      name: 'Quartz Concrete Bonding Primer',
      spec: 'Rough grip coat for smooth concrete before plaster',
      coverage: '≈ 0.3 kg/m²',
      minWholesale: 'from 45 kg',
    },
  },
  'wood-varnish': {
    ky: {
      name: 'Жыгач лагы жалтырак / күңүрт',
      spec: 'Алкид-уретан, эскирүүгө туруктуу',
      coverage: '≈ 1 л 1 катка 10–12 м²',
      minWholesale: '15 л-ден баштап',
    },
    en: {
      name: 'Wood Varnish Gloss / Matte',
      spec: 'Alkyd-urethane, wear-resistant',
      coverage: '≈ 1 L per 10–12 m² (1 coat)',
      minWholesale: 'from 15 L',
    },
  },
  olifa: {
    ky: {
      name: 'Олифа Оксоль',
      spec: 'Боёр алдында жыгачты сиңирүү үчүн',
      coverage: '≈ 1 л 8–10 м²ге жетет',
      minWholesale: '20 л-ден баштап',
    },
    en: {
      name: 'Drying Oil (Olifa Oxol)',
      spec: 'Wood impregnation before painting',
      coverage: '≈ 1 L per 8–10 m²',
      minWholesale: 'from 20 L',
    },
  },
  'solvent-646': {
    ky: {
      name: 'Эриткич 646 / Уайт-спирит',
      spec: 'Эмаль, лакты суюлтуу жана шайман тазалоо',
      minWholesale: '20 л-ден баштап',
    },
    en: {
      name: 'Solvent 646 / White Spirit',
      spec: 'For thinning enamels, varnishes & tool cleaning',
      minWholesale: 'from 20 L',
    },
  },
  'color-paste': {
    ky: {
      name: 'Универсалдуу колер-паста (100 мл)',
      spec: '24 түс бар, суу жана алкид боёктор үчүн',
      minWholesale: '20 даанадан баштап',
    },
    en: {
      name: 'Universal Tint Paste (100 ml)',
      spec: '24 shades in stock, for water & alkyd paints',
      minWholesale: 'from 20 pcs',
    },
  },
  'wood-antiseptic': {
    ky: {
      name: 'Жыгач үчүн антисептик',
      spec: 'Чирүүдөн, көктөн жана курт-кумурскадан өрт-био коргоо',
      coverage: '≈ 1 л 5–6 м²ге жетет',
      minWholesale: '30 л-ден баштап',
    },
    en: {
      name: 'Wood Fire & Bio Antiseptic',
      spec: 'Protection against rot, mold & wood borers',
      coverage: '≈ 1 L per 5–6 m²',
      minWholesale: 'from 30 L',
    },
  },
  'silicone-sealant': {
    ky: {
      name: 'Санитардык силикон герметик',
      spec: '280 мл, тунук / ак, көккө каршы',
      minWholesale: '12 даанадан баштап',
    },
    en: {
      name: 'Sanitary Silicone Sealant',
      spec: '280 ml cartridge, clear / white, anti-mold',
      minWholesale: 'from 12 pcs',
    },
  },
  'mounting-foam': {
    ky: {
      name: 'Бардык мезгилдик монтаж көбүгү (750 мл)',
      spec: 'Чыгышы 65 л чейин, тиричилик жана тапанча үчүн',
      minWholesale: '12 даанадан баштап',
    },
    en: {
      name: 'All-Season PU Mounting Foam (750 ml)',
      spec: 'Yield up to 65 L, straw & gun grades',
      minWholesale: 'from 12 pcs',
    },
  },
  'screws-wood': {
    ky: {
      name: 'Жыгач / ГКЛ саморездери 3,5×35 мм',
      spec: 'Фосфатталган кара, салмак боюнча',
      coverage: '≈ 1 кг да 500 даана',
      minWholesale: '10 кг-дан баштап',
    },
    en: {
      name: 'Wood & Drywall Screws 3.5×35 mm',
      spec: 'Black phosphate coated, sold by weight',
      coverage: '≈ 500 pcs per 1 kg',
      minWholesale: 'from 10 kg',
    },
  },
  'dowels-6x40': {
    ky: {
      name: 'Дюбель-мык 6×40 мм (100 даана)',
      spec: 'Полипропилен + цинктелген бурама, таңгак',
      minWholesale: '10 таңг. баштап',
    },
    en: {
      name: 'Hammer-In Wall Anchor 6×40 mm (100 pcs)',
      spec: 'Nylon plug + galvanized screw, box',
      minWholesale: 'from 10 boxes',
    },
  },
  'nails-100': {
    ky: {
      name: 'Курулуш мыктары 4×100 мм',
      spec: 'ГОСТ 4028-63, каптоосуз болот',
      coverage: '≈ 1 кг да 100 даана',
      minWholesale: '25 кг-дан баштап',
    },
    en: {
      name: 'Common Wire Nails 4×100 mm',
      spec: 'Uncoated structural steel nails',
      coverage: '≈ 100 pcs per 1 kg',
      minWholesale: 'from 25 kg',
    },
  },
  'anchor-10x100': {
    ky: {
      name: 'Гайкалуу анкер болту 10×100 мм',
      spec: 'Цинктелген болот, бетон жана кирпич үчүн',
      minWholesale: '50 даанадан баштап',
    },
    en: {
      name: 'Sleeve Anchor Bolt 10×100 mm',
      spec: 'Zinc-plated steel for concrete & brick',
      minWholesale: 'from 50 pcs',
    },
  },
  'gloves-cotton': {
    ky: {
      name: 'ПВХ чекиттүү ХБ жумушчу кол кап (жуп)',
      spec: 'Тыгыздыгы 10-класс, 4 жиптүү, бекемделген',
      minWholesale: '50 жуптан баштап',
    },
    en: {
      name: 'Cotton Work Gloves with PVC Dots (Pair)',
      spec: '10-gauge knit, 4-ply reinforced cuff',
      minWholesale: 'from 50 pairs',
    },
  },
  'roller-250': {
    ky: {
      name: 'Микрофибра боёк валиги 250 мм',
      spec: 'Туткасы менен толук, түгү 12 мм',
      minWholesale: '10 даанадан баштап',
    },
    en: {
      name: 'Microfiber Paint Roller 250 mm',
      spec: 'Complete with handle, 12 mm nap',
      minWholesale: 'from 10 pcs',
    },
  },
  'brush-50': {
    ky: {
      name: 'Жалпак щётка 50 мм (табигый кыл)',
      spec: 'Эмаль, лак жана суу боёктору үчүн',
      minWholesale: '15 даанадан баштап',
    },
    en: {
      name: 'Flat Paint Brush 50 mm (Natural Bristle)',
      spec: 'For enamels, varnishes & emulsion paints',
      minWholesale: 'from 15 pcs',
    },
  },
  'spatula-350': {
    ky: {
      name: 'Фасад шпатели 350 мм',
      spec: 'Дат баспас болот тили, резина тутка',
      minWholesale: '10 даанадан баштап',
    },
    en: {
      name: 'Facade Putty Knife 350 mm',
      spec: 'Stainless steel blade, rubberized grip',
      minWholesale: 'from 10 pcs',
    },
  },
  'tape-measure-5m': {
    ky: {
      name: 'Өлчөөчү рулетка 5 м × 19 мм',
      spec: 'Резиналанган корпус, магнит илмек',
      minWholesale: '10 даанадан баштап',
    },
    en: {
      name: 'Measuring Tape 5 m × 19 mm',
      spec: 'Rubberized casing, magnetic hook',
      minWholesale: 'from 10 pcs',
    },
  },
  'spirit-level-80': {
    ky: {
      name: 'Курулуш деңгээли (уровень) 80 см',
      spec: 'Күчөтүлгөн алюминий профиль, 3 көзчө',
      minWholesale: '6 даанадан баштап',
    },
    en: {
      name: 'Aluminum Spirit Level 80 cm',
      spec: 'Reinforced box profile, 3 vials',
      minWholesale: 'from 6 pcs',
    },
  },
  'bucket-20l': {
    ky: {
      name: 'Курулуш челеги 20 л',
      spec: 'Соккуга туруктуу пластик, чен шкаласы бар',
      minWholesale: '15 даанадан баштап',
    },
    en: {
      name: 'Heavy-Duty Builder Bucket 20 L',
      spec: 'Impact-resistant plastic with volume scale',
      minWholesale: 'from 15 pcs',
    },
  },
  'trash-bags': {
    ky: {
      name: 'Курулуш таштанды кабы',
      spec: 'Полипропилен 50×90 см, 50 кг чейин',
      minWholesale: '100 даанадан баштап',
    },
    en: {
      name: 'Woven Rubble Sack',
      spec: 'Polypropylene 50×90 cm, up to 50 kg load',
      minWholesale: 'from 100 pcs',
    },
  },
  'extension-cord-25': {
    ky: {
      name: 'Катушкадагы узарткыч 25 м',
      spec: '4 розетка, ПВС 2×1,5 зым, 3,5 кВт чейин',
      minWholesale: '4 даанадан баштап',
    },
    en: {
      name: '25 m Cable Reel Extension Cord',
      spec: '4 sockets, 2×1.5 mm² cable, up to 3.5 kW',
      minWholesale: 'from 4 pcs',
    },
  },
  'door-lock': {
    ky: {
      name: 'Туткалуу оймо кулпу (топтом)',
      spec: 'Цилиндр механизми, 5 ачкыч',
      minWholesale: '6 даанадан баштап',
    },
    en: {
      name: 'Mortise Door Lock Set with Handles',
      spec: 'Cylinder core, 5 keys included',
      minWholesale: 'from 6 pcs',
    },
  },
  'door-hinge': {
    ky: {
      name: 'Болот эшик илгичи 100×70 мм',
      spec: 'Универсалдуу, подшипниктүү',
      minWholesale: '20 даанадан баштап',
    },
    en: {
      name: 'Steel Door Hinge 100×70 mm',
      spec: 'Universal bearing hinge',
      minWholesale: 'from 20 pcs',
    },
  },
  'masking-tape': {
    ky: {
      name: 'Боёк скотчу 48 мм × 50 м',
      spec: 'Креп кагазы, из калтырбайт',
      minWholesale: '24 рулондон баштап',
    },
    en: {
      name: 'Painter Masking Tape 48 mm × 50 m',
      spec: 'Crepe paper, clean residue-free removal',
      minWholesale: 'from 24 rolls',
    },
  },
};

export function getLocalizedProduct(product: Product, lang: Language) {
  if (lang === 'ru') {
    return {
      name: product.name,
      spec: product.spec,
      coverage: product.coverage,
      minWholesale: product.minWholesale,
    };
  }
  const tr = PRODUCT_TRANSLATIONS[product.id]?.[lang];
  if (!tr) {
    return {
      name: product.name,
      spec: product.spec,
      coverage: product.coverage,
      minWholesale: product.minWholesale,
    };
  }
  return tr;
}
