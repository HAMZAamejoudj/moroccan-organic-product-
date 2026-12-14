import type { Locale } from '@/i18n';

export type BenefitKey = 'argan' | 'pricklyPear' | 'blackSoap' | 'ghassoul' | 'nila' | 'akerFassi';

export interface BenefitSection {
  key: BenefitKey;
  title: string;
  text: string;
  items: string[];
  origin: string;
  linkLabel: string;
}

export interface BenefitsDictionary {
  seo: { title: string; description: string };
  intro: { title: string; lead: string; home: string; current: string };
  sections: BenefitSection[];
  originLabel: string;
  noteTitle: string;
  note: string;
}

export const BENEFIT_TARGETS: Record<BenefitKey, { href: string }> = {
  argan: { href: '/benefits/argan-oil-benefits' },
  pricklyPear: { href: '/benefits/prickly-pear-seed-oil-benefits' },
  blackSoap: { href: '/benefits/moroccan-black-soap-benefits' },
  ghassoul: { href: '/benefits/ghassoul-clay-benefits' },
  nila: { href: '/benefits/nila-powder-benefits' },
  akerFassi: { href: '/benefits/aker-fassi-benefits' },
};

const en: BenefitsDictionary = {
  seo: {
    title: 'Benefits of Moroccan Argan Oil, Prickly Pear Oil and Hammam Products',
    description:
      'Why brands and spas choose Moroccan argan oil, prickly pear seed oil, black soap, ghassoul, Nila and Aker Fassi: key benefits and uses for your range.',
  },
  intro: {
    title: 'Benefits of Moroccan Oils and Hammam Products',
    lead: 'A quick guide to what each of our core ingredients offers your customers and your product range, from argan and prickly pear oil to black soap, ghassoul, Nila and Aker Fassi.',
    home: 'Home',
    current: 'Benefits',
  },
  sections: [
    {
      key: 'argan',
      origin: "The kernels of the argan tree (Argania spinosa), which grows wild in the Souss region of south-west Morocco. The kernels are cracked, then cold-pressed.",
      title: 'Argan Oil',
      text: 'Cold-pressed from unroasted kernels, argan oil is the best-known Moroccan beauty oil and a reliable hero for a new range.',
      items: [
        'Rich in vitamin E and fatty acids that leave skin feeling soft and nourished',
        'Dry-touch finish that absorbs without a heavy film',
        'One ingredient for face, hair, nails and body care',
        'Well known to customers, so it is easy to explain and to sell',
      ],
      linkLabel: 'See bulk argan oil',
    },
    {
      key: 'pricklyPear',
      origin: "The tiny seeds inside the fruit of the prickly pear cactus (Opuntia ficus-indica). Roughly a ton of fruit is needed to press a litre of oil.",
      title: 'Prickly Pear Seed Oil',
      text: 'A rare, light oil pressed from tiny cactus seeds, chosen for premium facial and eye care.',
      items: [
        'High in linoleic acid and vitamin E with a light, fast-absorbing feel',
        'Popular in face serums, elixirs and eye care',
        'A few drops are enough, so small bottles carry a premium price',
        'Exotic, scarce ingredient story for luxury positioning',
      ],
      linkLabel: 'See prickly pear seed oil',
    },
    {
      key: 'blackSoap',
      origin: "Made from olives: olive oil and olive paste blended with potash and left to mature into a soft, dark paste.",
      title: 'Beldi Black Soap',
      text: 'The signature product of the hammam: a soft, olive-based paste used before scrubbing.',
      items: [
        'Traditionally used to loosen dead skin before the kessa glove',
        'Soft paste that spreads easily on damp skin',
        'Sold in buckets for spas and in small jars for retail',
        'Pairs naturally with a scrub and a finishing oil',
      ],
      linkLabel: 'View product details',
    },
    {
      key: 'ghassoul',
      origin: "A natural mineral clay (also spelled rhassoul) mined in the Atlas mountains, then dried, cleaned and ground.",
      title: 'Ghassoul Clay',
      text: 'A mineral clay from the Atlas mountains, used for generations as a gentle cleanser for skin and hair.',
      items: [
        'Fine powder or flakes that mix with water into a smooth paste',
        'Traditionally valued for cleansing without a harsh feel',
        'Used as a face, body and hair mask',
        'A natural partner to black soap in a hammam set',
      ],
      linkLabel: 'View product details',
    },
    {
      key: 'nila',
      origin: "A blue pigment powder used in Morocco for generations, sold as a fine powder for traditional beauty rituals.",
      title: 'Nila Powder',
      text: 'A blue powder used in traditional brightening rituals and now popular in spa and mask ranges.',
      items: [
        'Traditionally used in brightening rituals for skin',
        'Works in masks and body treatments for hammam and spa menus',
        'Striking blue colour that stands out on the shelf',
        'Available as loose powder or as a ready-to-use mask',
      ],
      linkLabel: 'View product details',
    },
    {
      key: 'akerFassi',
      origin: "A natural red colour from Fez, traditionally prepared from dried plant material and ground to a fine powder.",
      title: 'Aker Fassi',
      text: 'A red powder made from plant material, long used as a natural lip and cheek tint in Morocco.',
      items: [
        'Natural-looking colour for lips and cheeks',
        'A traditional Moroccan beauty ritual with a story customers enjoy',
        'Flexible base for lip stains and blush ideas',
        'Attractive in jars and sachets for gift sets',
      ],
      linkLabel: 'View product details',
    },
  ],
  originLabel: "Where it comes from",
  noteTitle: 'Good to know',
  note: 'These products are for cosmetic use. Results vary from person to person, so we always recommend a patch test before first use. This page is general information, not medical advice.',
};

const fr: BenefitsDictionary = {
  seo: {
    title: 'Bienfaits de l’huile d’argan, de la figue de barbarie et des produits de hammam',
    description:
      'Pourquoi marques et spas choisissent l’huile d’argan, l’huile de figue de barbarie, le savon noir, le ghassoul, la Nila et l’Aker Fassi : avantages et usages pour votre gamme.',
  },
  intro: {
    title: 'Bienfaits des huiles marocaines et des produits de hammam',
    lead: 'Un guide rapide de ce que chacun de nos ingrédients clés apporte à vos clients et à votre gamme, de l’huile d’argan et de figue de barbarie au savon noir, au ghassoul, à la Nila et à l’Aker Fassi.',
    home: 'Accueil',
    current: 'Bienfaits',
  },
  sections: [
    {
      key: 'argan',
      origin: "Les amandons de l’arganier (Argania spinosa), qui pousse à l’état sauvage dans la région du Souss, dans le sud-ouest du Maroc. Les amandons sont cassés puis pressés à froid.",
      title: 'Huile d’argan',
      text: 'Pressée à froid à partir d’amandons non torréfiés, l’huile d’argan est l’huile de beauté marocaine la plus connue et une valeur sûre pour lancer une gamme.',
      items: [
        'Riche en vitamine E et en acides gras qui laissent la peau douce et nourrie',
        'Toucher sec : elle pénètre sans film gras',
        'Un seul ingrédient pour le visage, les cheveux, les ongles et le corps',
        'Bien connue des clients, donc facile à expliquer et à vendre',
      ],
      linkLabel: 'Découvrir l’huile d’argan en vrac',
    },
    {
      key: 'pricklyPear',
      origin: "Les minuscules pépins du fruit du figuier de barbarie (Opuntia ficus-indica). Il faut environ une tonne de fruits pour presser un litre d’huile.",
      title: 'Huile de pépins de figue de barbarie',
      text: 'Une huile rare et légère pressée à partir de minuscules pépins de cactus, choisie pour les soins premium du visage et des yeux.',
      items: [
        'Riche en acide linoléique et en vitamine E, au toucher léger qui pénètre vite',
        'Appréciée dans les sérums visage, élixirs et soins des yeux',
        'Quelques gouttes suffisent : les petits flacons justifient un prix premium',
        'Un ingrédient rare et exotique pour un positionnement de luxe',
      ],
      linkLabel: 'Découvrir la figue de barbarie',
    },
    {
      key: 'blackSoap',
      origin: "Fabriqué à partir d’olives : huile et pâte d’olive mélangées à de la potasse, puis laissées à maturer en une pâte souple et sombre.",
      title: 'Savon noir beldi',
      text: 'Le produit emblématique du hammam : une pâte molle à base d’olive utilisée avant le gommage.',
      items: [
        'Traditionnellement utilisé pour décoller les cellules mortes avant le gant kessa',
        'Pâte souple qui s’étale facilement sur la peau humide',
        'Vendu en seaux pour les spas et en petits pots pour la vente',
        'S’associe naturellement à un gommage et à une huile de finition',
      ],
      linkLabel: 'Voir la fiche produit',
    },
    {
      key: 'ghassoul',
      origin: "Une argile minérale naturelle (aussi écrite rhassoul) extraite dans les montagnes de l’Atlas, puis séchée, nettoyée et broyée.",
      title: 'Argile ghassoul',
      text: 'Une argile minérale des montagnes de l’Atlas, utilisée depuis des générations comme nettoyant doux pour la peau et les cheveux.',
      items: [
        'Poudre fine ou morceaux qui se mélangent à l’eau en une pâte lisse',
        'Traditionnellement appréciée pour nettoyer sans agresser',
        'Utilisée en masque visage, corps et cheveux',
        'Le partenaire naturel du savon noir dans un coffret hammam',
      ],
      linkLabel: 'Voir la fiche produit',
    },
    {
      key: 'nila',
      origin: "Une poudre pigmentaire bleue utilisée depuis des générations au Maroc, vendue en poudre fine pour les rituels de beauté traditionnels.",
      title: 'Poudre de Nila',
      text: 'Une poudre bleue utilisée dans des rituels traditionnels d’éclat, aujourd’hui très présente dans les gammes spa et masques.',
      items: [
        'Traditionnellement utilisée dans des rituels d’éclat pour la peau',
        'Idéale en masques et soins corps pour les cartes hammam et spa',
        'Couleur bleue marquante qui se remarque en rayon',
        'Disponible en poudre libre ou en masque prêt à l’emploi',
      ],
      linkLabel: 'Voir la fiche produit',
    },
    {
      key: 'akerFassi',
      origin: "Une couleur rouge naturelle de Fès, traditionnellement préparée à partir de matières végétales séchées et réduites en poudre fine.",
      title: 'Aker Fassi',
      text: 'Une poudre rouge d’origine végétale, utilisée depuis longtemps au Maroc comme fard naturel pour les lèvres et les joues.',
      items: [
        'Couleur d’aspect naturel pour les lèvres et les joues',
        'Un rituel de beauté marocain traditionnel avec une histoire qui plaît aux clients',
        'Base flexible pour des teintes à lèvres et idées de blush',
        'Joli en pots et sachets pour des coffrets cadeaux',
      ],
      linkLabel: 'Voir la fiche produit',
    },
  ],
  originLabel: "D’où ça vient",
  noteTitle: 'Bon à savoir',
  note: 'Ces produits sont à usage cosmétique. Les résultats varient d’une personne à l’autre : nous recommandons toujours un test cutané avant la première utilisation. Cette page est une information générale, pas un avis médical.',
};

const ar: BenefitsDictionary = {
  seo: {
    title: 'فوائد زيت الأركان وزيت التين الشوكي ومنتجات الحمام المغربي',
    description:
      'لماذا تختار العلامات والسبا زيت الأركان وزيت بذور التين الشوكي والصابون الأسود والغاسول والنيلة وعكر فاسي: أهم الفوائد والاستعمالات لتشكيلتك.',
  },
  intro: {
    title: 'فوائد الزيوت المغربية ومنتجات الحمام',
    lead: 'دليل سريع لما يقدمه كل مكون من مكوناتنا الأساسية لزبائنك ولتشكيلتك، من زيت الأركان وزيت التين الشوكي إلى الصابون الأسود والغاسول والنيلة وعكر فاسي.',
    home: 'الرئيسية',
    current: 'الفوائد',
  },
  sections: [
    {
      key: 'argan',
      origin: "نوى شجرة الأركان (Argania spinosa) التي تنمو برياً في منطقة سوس بجنوب غرب المغرب. يُكسَّر النوى ثم يُعصر على البارد.",
      title: 'زيت الأركان',
      text: 'زيت الأركان المعصور على البارد من نوى غير محمصة هو أشهر زيت جمال مغربي ونجم موثوق لتشكيلة جديدة.',
      items: [
        'غني بفيتامين E والأحماض الدهنية التي تترك البشرة ناعمة ومغذاة',
        'ملمس جاف يُمتص دون طبقة دهنية',
        'مكون واحد للوجه والشعر والأظافر والجسم',
        'معروف لدى الزبائن، فيسهل شرحه وبيعه',
      ],
      linkLabel: 'تفاصيل زيت الأركان بالجملة',
    },
    {
      key: 'pricklyPear',
      origin: "البذور الصغيرة داخل ثمرة صبار التين الشوكي (Opuntia ficus-indica). يلزم نحو طن من الثمار لعصر لتر واحد من الزيت.",
      title: 'زيت بذور التين الشوكي',
      text: 'زيت نادر وخفيف يُعصر من بذور صبار صغيرة جداً، ويُختار للعناية الراقية بالوجه والعينين.',
      items: [
        'غني بحمض اللينوليك وفيتامين E بملمس خفيف وسريع الامتصاص',
        'رائج في سيروم الوجه والإكسيرات والعناية بالعين',
        'بضع قطرات تكفي، فتحمل القنينات الصغيرة سعراً راقياً',
        'مكون نادر وغريب يناسب التموضع الفاخر',
      ],
      linkLabel: 'تفاصيل زيت التين الشوكي',
    },
    {
      key: 'blackSoap',
      origin: "يُصنع من الزيتون: زيت وعجينة الزيتون تُخلط بالبوتاس وتُترك لتنضج حتى تصبح عجينة طرية داكنة.",
      title: 'الصابون الأسود البلدي',
      text: 'المنتج المميز للحمام: عجينة طرية أساسها الزيتون تُستعمل قبل التقشير.',
      items: [
        'يُستعمل تقليدياً لتفكيك الخلايا الميتة قبل كيس الحمام',
        'عجينة طرية تنتشر بسهولة على البشرة الرطبة',
        'يُباع في دلاء للسبا وفي علب صغيرة للتجزئة',
        'يتكامل طبيعياً مع المقشر وزيت الختام',
      ],
      linkLabel: 'عرض تفاصيل المنتج',
    },
    {
      key: 'ghassoul',
      origin: "طين معدني طبيعي (يُكتب أيضاً رسول) يُستخرج من جبال الأطلس ثم يُجفف ويُنظف ويُطحن.",
      title: 'طين الغاسول',
      text: 'طين معدني من جبال الأطلس، يُستعمل منذ أجيال كمنظف لطيف للبشرة والشعر.',
      items: [
        'مسحوق ناعم أو رقائق تُخلط بالماء لتصبح عجينة ناعمة',
        'يُقدَّر تقليدياً لأنه ينظف دون قسوة',
        'يُستعمل كقناع للوجه والجسم والشعر',
        'الشريك الطبيعي للصابون الأسود في طقم الحمام',
      ],
      linkLabel: 'عرض تفاصيل المنتج',
    },
    {
      key: 'nila',
      origin: "مسحوق صباغ أزرق يُستعمل في المغرب منذ أجيال، ويُباع مسحوقاً ناعماً لطقوس الجمال التقليدية.",
      title: 'مسحوق النيلة',
      text: 'مسحوق أزرق يُستعمل في طقوس تقليدية للإشراق، ورائج اليوم في تشكيلات السبا والأقنعة.',
      items: [
        'يُستعمل تقليدياً في طقوس إشراق البشرة',
        'مناسب للأقنعة وعلاجات الجسم في قوائم الحمام والسبا',
        'لون أزرق لافت يبرز على الرف',
        'متوفر مسحوقاً سائباً أو كقناع جاهز للاستعمال',
      ],
      linkLabel: 'عرض تفاصيل المنتج',
    },
    {
      key: 'akerFassi',
      origin: "لون أحمر طبيعي من فاس، يُحضَّر تقليدياً من مواد نباتية مجففة وتُطحن إلى مسحوق ناعم.",
      title: 'عكر فاسي',
      text: 'مسحوق أحمر من مواد نباتية، يُستعمل منذ زمن في المغرب كمزيّن طبيعي للشفاه والخدود.',
      items: [
        'لون طبيعي المظهر للشفاه والخدود',
        'طقس جمال مغربي تقليدي بقصة يحبها الزبائن',
        'قاعدة مرنة لأصباغ الشفاه وأفكار أحمر الخدود',
        'جذاب في علب وأكياس لطقوم الهدايا',
      ],
      linkLabel: 'عرض تفاصيل المنتج',
    },
  ],
  originLabel: "من أين يأتي",
  noteTitle: 'للعلم',
  note: 'هذه المنتجات للاستعمال التجميلي. تختلف النتائج من شخص لآخر، لذا ننصح دائماً بتجربة على منطقة صغيرة قبل أول استعمال. هذه الصفحة معلومات عامة وليست نصيحة طبية.',
};

const de: BenefitsDictionary = {
  seo: {
    title: 'Vorteile von Arganöl, Kaktusfeigenöl und marokkanischen Hammam-Produkten',
    description:
      'Warum Marken und Spas Arganöl, Kaktusfeigenkernöl, schwarze Seife, Ghassoul, Nila und Aker Fassi wählen: Vorteile und Einsatzmöglichkeiten für Ihre Linie.',
  },
  intro: {
    title: 'Vorteile marokkanischer Öle und Hammam-Produkte',
    lead: 'Ein kurzer Überblick, was jeder unserer Kernrohstoffe Ihren Kunden und Ihrer Produktlinie bietet, von Argan- und Kaktusfeigenöl bis zu schwarzer Seife, Ghassoul, Nila und Aker Fassi.',
    home: 'Startseite',
    current: 'Vorteile',
  },
  sections: [
    {
      key: 'argan',
      origin: "Die Kerne des Arganbaums (Argania spinosa), der wild in der Region Souss im Südwesten Marokkos wächst. Die Kerne werden geknackt und kaltgepresst.",
      title: 'Arganöl',
      text: 'Kaltgepresst aus ungerösteten Kernen ist Arganöl das bekannteste marokkanische Schönheitsöl und ein verlässlicher Hero für eine neue Linie.',
      items: [
        'Reich an Vitamin E und Fettsäuren, die die Haut weich und gepflegt wirken lassen',
        'Trockenes Hautgefühl: zieht ohne schweren Film ein',
        'Ein Inhaltsstoff für Gesicht, Haar, Nägel und Körperpflege',
        'Bei Kunden bekannt, daher leicht zu erklären und zu verkaufen',
      ],
      linkLabel: 'Arganöl im Großhandel ansehen',
    },
    {
      key: 'pricklyPear',
      origin: "Die winzigen Samen im Inneren der Kaktusfeige (Opuntia ficus-indica). Für einen Liter Öl wird etwa eine Tonne Früchte benötigt.",
      title: 'Kaktusfeigenkernöl',
      text: 'Ein seltenes, leichtes Öl aus winzigen Kaktuskernen, gewählt für hochwertige Gesichts- und Augenpflege.',
      items: [
        'Reich an Linolsäure und Vitamin E mit leichtem, schnell einziehendem Gefühl',
        'Beliebt in Gesichtsseren, Elixieren und Augenpflege',
        'Wenige Tropfen genügen, daher tragen kleine Flaschen einen Premiumpreis',
        'Seltener, exotischer Rohstoff für Luxuspositionierung',
      ],
      linkLabel: 'Kaktusfeigenkernöl ansehen',
    },
    {
      key: 'blackSoap',
      origin: "Aus Oliven hergestellt: Olivenöl und Olivenpaste werden mit Pottasche vermischt und zu einer weichen, dunklen Paste gereift.",
      title: 'Schwarze Beldi-Seife',
      text: 'Das Signaturprodukt des Hammams: eine weiche, olivenbasierte Paste, die vor dem Peeling aufgetragen wird.',
      items: [
        'Traditionell zum Lösen abgestorbener Hautzellen vor dem Kessa-Handschuh genutzt',
        'Weiche Paste, die sich leicht auf feuchter Haut verteilt',
        'Erhältlich in Eimern für Spas und kleinen Gläsern für den Handel',
        'Passt natürlich zu einem Peeling und einem Abschlussöl',
      ],
      linkLabel: 'Produktdetails ansehen',
    },
    {
      key: 'ghassoul',
      origin: "Ein natürlicher mineralischer Ton (auch Rhassoul geschrieben), der im Atlasgebirge abgebaut, getrocknet, gereinigt und gemahlen wird.",
      title: 'Ghassoul-Ton',
      text: 'Ein mineralischer Ton aus dem Atlasgebirge, seit Generationen als sanfter Reiniger für Haut und Haar verwendet.',
      items: [
        'Feines Pulver oder Flocken, die sich mit Wasser zu einer glatten Paste mischen',
        'Traditionell geschätzt für Reinigung ohne Härte',
        'Als Gesichts-, Körper- und Haarmaske verwendet',
        'Natürlicher Partner der schwarzen Seife im Hammam-Set',
      ],
      linkLabel: 'Produktdetails ansehen',
    },
    {
      key: 'nila',
      origin: "Ein blaues Pigmentpulver, das in Marokko seit Generationen verwendet und als feines Pulver für traditionelle Beauty-Rituale verkauft wird.",
      title: 'Nila-Pulver',
      text: 'Ein blaues Pulver für traditionelle Ausstrahlungsrituale, heute beliebt in Spa- und Maskenlinien.',
      items: [
        'Traditionell in Ritualen für ein strahlendes Hautbild verwendet',
        'Einsetzbar in Masken und Körperanwendungen für Hammam- und Spa-Karten',
        'Auffällige blaue Farbe, die im Regal heraussticht',
        'Als loses Pulver oder gebrauchsfertige Maske erhältlich',
      ],
      linkLabel: 'Produktdetails ansehen',
    },
    {
      key: 'akerFassi',
      origin: "Eine natürliche rote Farbe aus Fès, traditionell aus getrocknetem Pflanzenmaterial hergestellt und zu feinem Pulver gemahlen.",
      title: 'Aker Fassi',
      text: 'Ein rotes Pulver aus Pflanzenmaterial, in Marokko seit langem als natürlicher Lippen- und Wangenfarbstoff verwendet.',
      items: [
        'Natürlich wirkende Farbe für Lippen und Wangen',
        'Ein traditionelles marokkanisches Beauty-Ritual mit einer Geschichte, die Kunden mögen',
        'Flexible Basis für Lippenfarben und Rouge-Ideen',
        'Attraktiv in Gläsern und Beuteln für Geschenksets',
      ],
      linkLabel: 'Produktdetails ansehen',
    },
  ],
  originLabel: "Woher es kommt",
  noteTitle: 'Gut zu wissen',
  note: 'Diese Produkte sind für die kosmetische Anwendung bestimmt. Ergebnisse sind individuell verschieden, daher empfehlen wir stets einen Patch-Test vor der ersten Anwendung. Diese Seite ist allgemeine Information, keine medizinische Beratung.',
};

const DICTS: Record<Locale, BenefitsDictionary> = { en, fr, ar, de };

export function getBenefitsDictionary(locale: Locale): BenefitsDictionary {
  return DICTS[locale];
}
