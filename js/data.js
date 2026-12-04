/* ==========================================================================
   MADURAI BOOK EXPO — DIGITAL BILLBOARD CAMPAIGN DATA
   Theme: Terracotta Editorial (#A64B32, #C47755, #F3E5D5, #3A211B, #D6A66B)
   Note: All vendor names and book titles are illustrative exhibition placeholders.
   ========================================================================== */

window.BILLBOARD_CATEGORIES = [
  {
    id: 'tamil',
    title: 'Tamil Literature',
    subtitle: 'தமிழ் இலக்கியம் · Sangam & Modern Voices',
    image: 'assets/images/tamil-olai-chuvadi.jpg',
    accent: '#D6A66B',
    c1: '#A64B32',
    c2: '#3A211B',
    foil: '#D6A66B',
    motif: '❦'
  },
  {
    id: 'fiction',
    title: 'Fiction & Novels',
    subtitle: 'Literary Sagas, Mystery & Adventure',
    image: 'assets/images/vendor-fantasy.jpg',
    accent: '#D07A70',
    c1: '#8D3A33',
    c2: '#3A211B',
    foil: '#F3E5D5',
    motif: '❖'
  },
  {
    id: 'science',
    title: 'Science & Technology',
    subtitle: 'Computing, Cosmos & Innovation',
    image: 'assets/images/vendor-science.jpg',
    accent: '#78A2AA',
    c1: '#49666D',
    c2: '#242F33',
    foil: '#F3E5D5',
    motif: '◈'
  },
  {
    id: 'history',
    title: 'History & Culture',
    subtitle: 'Indian Heritage, World Chronicles & Biographies',
    image: 'assets/images/vendor-knowledge.jpg',
    accent: '#8FA478',
    c1: '#536144',
    c2: '#272D20',
    foil: '#F3E5D5',
    motif: '☸'
  },
  {
    id: 'children',
    title: "Children's Books",
    subtitle: 'Picture Books, Fables & Creative Learning',
    image: 'assets/images/vendor-children.jpg',
    accent: '#D89A48',
    c1: '#C47755',
    c2: '#5B3424',
    foil: '#F3E5D5',
    motif: '☀'
  },
  {
    id: 'art',
    title: 'Art & Creativity',
    subtitle: 'Drawing, Painting, Photography & Design',
    image: 'assets/images/vendor-art.jpg',
    accent: '#C9828C',
    c1: '#9A525C',
    c2: '#3A211B',
    foil: '#F3E5D5',
    motif: '✿'
  }
];

window.BILLBOARD_VENDORS = {
  tamil: {
    id: 'tamil',
    isTamilOnly: true,
    number: '01',
    badgeText: 'விற்பனையாளர் 01 · மாதிரிப் பதிப்பகம்',
    name: 'செந்தமிழ் இலக்கியக் கூடம்',
    categoryTitle: 'தமிழ் இலக்கியம்',
    accent: '#D6A66B',
    accentSoft: 'rgba(214, 166, 107, 0.22)',
    bgImage: 'assets/images/tamil-olai-chuvadi.jpg',
    bgAlt: 'ஓலைச்சுவடிகள் மற்றும் செம்மண் நிறப் பாரம்பரியத் தமிழ் நூல்கள்',
    quotePrimary: '“தமிழின் வாசம்... புத்தகங்களின் நேசம்!”',
    quoteSecondary: '“சொற்களில் ஒரு உலகம், கதைகளில் ஒரு பயணம்!”',
    description: 'பழந்தமிழ் ஓலைச்சுவடி மரபு முதல் நவீன தமிழ் எழுத்துலகம் வரை காலத்தால் அழியாத நூல்களின் சிறப்புக் காட்சியகம்.',
    highlights: [
      'தமிழ் இலக்கியம்',
      'சங்க இலக்கியங்கள்',
      'சிறுகதைகள்',
      'புதினங்கள்',
      'கவிதைகள்',
      'வரலாற்று நூல்கள்'
    ],
    books: [
      {
        id: 'tb1',
        eyebrow: 'சங்க இலக்கியங்கள்',
        title: 'சங்கத் தமிழ் கருவூலம்',
        author: 'குறுந்தொகை · அகநானூறு',
        tag: 'மரபுப் பதிப்பு',
        motif: '❦',
        c1: '#A64B32',
        c2: '#3A211B',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      },
      {
        id: 'tb2',
        eyebrow: 'புதினங்கள் · சிறுகதைகள்',
        title: 'வைகைக் கரைக் கதைகள்',
        author: 'தமிழ்ச் சிறுகதைத் தொகுப்பு',
        tag: 'இலக்கியப் பதிப்பு',
        motif: '✦',
        c1: '#8D3A25',
        c2: '#2E1712',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      },
      {
        id: 'tb3',
        eyebrow: 'கவிதைகள் · வரலாற்று நூல்கள்',
        title: 'மதுரை மாநகர் வரலாறு',
        author: 'பாண்டிய நாட்டு ஆய்வுரை',
        tag: 'சிறப்பு வெளியீடு',
        motif: '☸',
        c1: '#C47755',
        c2: '#4A261B',
        ink: '#F3E5D5',
        foil: '#F3E5D5'
      }
    ]
  },

  fiction: {
    id: 'fiction',
    isTamilOnly: false,
    number: '02',
    badgeText: 'VENDOR 02 · ILLUSTRATIVE EXHIBITOR',
    name: 'The Velvet Page House',
    categoryTitle: 'Fiction & Novels',
    accent: '#D07A70',
    accentSoft: 'rgba(208, 122, 112, 0.24)',
    bgImage: 'assets/images/vendor-fantasy.jpg',
    bgAlt: 'Illuminated arched library filled with clothbound fiction novels',
    quotePrimary: 'Worlds woven in mystery, wonder, and unforgettable prose.',
    quoteSecondary: null,
    description: 'Curated modern literary collections, atmospheric mystery novels, sweeping adventure stories, and timeless fiction.',
    highlights: [
      'Fiction Collections',
      'Mystery Novels',
      'Adventure Stories',
      'Modern Literary Collections'
    ],
    books: [
      {
        id: 'fb1',
        eyebrow: 'MYSTERY NOVEL',
        title: 'Lanterns of the Old Quarter',
        author: 'Illustrative Mystery Edition',
        tag: 'Collector Edition',
        motif: '❖',
        c1: '#8E3730',
        c2: '#3A211B',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      },
      {
        id: 'fb2',
        eyebrow: 'ADVENTURE',
        title: 'Across the Monsoon Sea',
        author: 'Illustrative Adventure Saga',
        tag: 'Hardcover Saga',
        motif: '✧',
        c1: '#A64B32',
        c2: '#2D1712',
        ink: '#F3E5D5',
        foil: '#F3E5D5'
      },
      {
        id: 'fb3',
        eyebrow: 'MODERN LITERARY',
        title: 'Letters in Warm Amber',
        author: 'Illustrative Literary Series',
        tag: 'Fiction Collection',
        motif: '❋',
        c1: '#75302B',
        c2: '#261310',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      }
    ]
  },

  science: {
    id: 'science',
    isTamilOnly: false,
    number: '03',
    badgeText: 'VENDOR 03 · ILLUSTRATIVE EXHIBITOR',
    name: 'Meridian Science Press',
    categoryTitle: 'Science & Technology',
    accent: '#78A2AA',
    accentSoft: 'rgba(120, 162, 170, 0.24)',
    bgImage: 'assets/images/vendor-science.jpg',
    bgAlt: 'Terracotta-lit walnut shelves with science monographs, brass armillary sphere, and geometric optical prisms',
    quotePrimary: 'Where curiosity meets discovery, computation, and the cosmos.',
    quoteSecondary: null,
    description: 'Essential volumes on modern science, computer science, emerging technology, and landmark human discoveries.',
    highlights: [
      'Science Books',
      'Technology',
      'Computer Science',
      'Innovation & Discoveries'
    ],
    books: [
      {
        id: 'sb1',
        eyebrow: 'COMPUTER SCIENCE',
        title: 'Foundations of Computation',
        author: 'Illustrative Technical Folio',
        tag: 'Technical Folio',
        motif: '◈',
        c1: '#48686F',
        c2: '#242B2D',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      },
      {
        id: 'sb2',
        eyebrow: 'INNOVATION',
        title: 'Architects of Tomorrow',
        author: 'Illustrative Tech Monograph',
        tag: 'Science & Tech',
        motif: '✦',
        c1: '#5C7B82',
        c2: '#2A231F',
        ink: '#F3E5D5',
        foil: '#F3E5D5'
      },
      {
        id: 'sb3',
        eyebrow: 'DISCOVERIES',
        title: 'The Quiet Cosmos',
        author: 'Illustrative Science Atlas',
        tag: 'Illustrated Atlas',
        motif: '⚛',
        c1: '#3C545A',
        c2: '#1E1A18',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      }
    ]
  },

  history: {
    id: 'history',
    isTamilOnly: false,
    number: '04',
    badgeText: 'VENDOR 04 · ILLUSTRATIVE EXHIBITOR',
    name: 'Vaigai Chronicle Books',
    categoryTitle: 'History & Culture',
    accent: '#8FA478',
    accentSoft: 'rgba(143, 164, 120, 0.24)',
    bgImage: 'assets/images/vendor-knowledge.jpg',
    bgAlt: 'Heritage library volumes with brass magnifying glass and leather-bound historical chronicles',
    quotePrimary: 'Civilizations remembered through stone, memory, and biography.',
    quoteSecondary: null,
    description: 'Deeply researched Indian history, world civilizations, cultural literature, and enduring historical biographies.',
    highlights: [
      'Indian History',
      'World History',
      'Cultural Literature',
      'Historical Biographies'
    ],
    books: [
      {
        id: 'hb1',
        eyebrow: 'INDIAN HISTORY',
        title: 'Chronicles of Southern Kingdoms',
        author: 'Illustrative Heritage Archive',
        tag: 'Heritage Folio',
        motif: '❖',
        c1: '#586848',
        c2: '#2B241C',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      },
      {
        id: 'hb2',
        eyebrow: 'CULTURAL LITERATURE',
        title: 'Temples, Rivers & Trade',
        author: 'Illustrative Cultural Volume',
        tag: 'Cultural Edition',
        motif: '☸',
        c1: '#6D7A58',
        c2: '#3A211B',
        ink: '#F3E5D5',
        foil: '#F3E5D5'
      },
      {
        id: 'hb3',
        eyebrow: 'BIOGRAPHIES',
        title: 'Voices That Shaped Centuries',
        author: 'Illustrative World Chronicle',
        tag: 'World History',
        motif: '⚓',
        c1: '#49563B',
        c2: '#231D18',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      }
    ]
  },

  children: {
    id: 'children',
    isTamilOnly: false,
    number: '05',
    badgeText: 'VENDOR 05 · ILLUSTRATIVE EXHIBITOR',
    name: 'Little Banyan Press',
    categoryTitle: "Children's Books",
    accent: '#DDA14A',
    accentSoft: 'rgba(221, 161, 74, 0.26)',
    bgImage: 'assets/images/vendor-children.jpg',
    bgAlt: 'Sunlit children reading corner with illustrated storybooks',
    quotePrimary: 'Sparking lifelong wonder on every illustrated page.',
    quoteSecondary: null,
    description: 'Joyful storybooks, tactile picture books, playful educational guides, and creative learning for young minds.',
    highlights: [
      'Storybooks',
      'Picture Books',
      'Educational Books',
      'Creative Learning'
    ],
    books: [
      {
        id: 'cb1',
        eyebrow: 'PICTURE BOOK',
        title: 'The Sparrow Above the Tower',
        author: 'Illustrative Picture Book',
        tag: 'Ages 4 – 8',
        motif: '☀',
        c1: '#C47755',
        c2: '#4A261B',
        ink: '#F3E5D5',
        foil: '#F6D79A'
      },
      {
        id: 'cb2',
        eyebrow: 'STORYBOOK',
        title: 'Tales Under the Banyan Shade',
        author: 'Illustrative Fable Series',
        tag: 'Ages 7 – 11',
        motif: '★',
        c1: '#B87E35',
        c2: '#3A211B',
        ink: '#F3E5D5',
        foil: '#F3E5D5'
      },
      {
        id: 'cb3',
        eyebrow: 'CREATIVE LEARNING',
        title: 'A Curious Child’s Atlas',
        author: 'Illustrative Learning Guide',
        tag: 'Educational',
        motif: '☁',
        c1: '#A64B32',
        c2: '#3A211B',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      }
    ]
  },

  art: {
    id: 'art',
    isTamilOnly: false,
    number: '06',
    badgeText: 'VENDOR 06 · ILLUSTRATIVE EXHIBITOR',
    name: 'Atelier Clay & Ink',
    categoryTitle: 'Art & Creativity',
    accent: '#C9828C',
    accentSoft: 'rgba(201, 130, 140, 0.24)',
    bgImage: 'assets/images/vendor-art.jpg',
    bgAlt: 'Sunlit terracotta art studio with linen-bound art monographs, open watercolour sketchbook, terracotta pigments, and vintage camera',
    quotePrimary: 'Celebrating colour, form, light, and fearless imagination.',
    quoteSecondary: null,
    description: 'Inspiring editions on drawing, painting, visual photography, traditional craft, and creative studio practice.',
    highlights: [
      'Drawing',
      'Painting',
      'Photography',
      'Creative Inspiration'
    ],
    books: [
      {
        id: 'ab1',
        eyebrow: 'PAINTING & COLOUR',
        title: 'Pigment, Clay & Gold Leaf',
        author: 'Illustrative Fine Arts Folio',
        tag: 'Fine Arts',
        motif: '✿',
        c1: '#9C4D59',
        c2: '#3A211B',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      },
      {
        id: 'ab2',
        eyebrow: 'PHOTOGRAPHY',
        title: 'Quiet Light & Architecture',
        author: 'Illustrative Visual Monograph',
        tag: 'Visual Plate',
        motif: '♪',
        c1: '#A64B32',
        c2: '#2C1814',
        ink: '#F3E5D5',
        foil: '#F3E5D5'
      },
      {
        id: 'ab3',
        eyebrow: 'DRAWING & CRAFT',
        title: 'Line, Paper & Imagination',
        author: 'Illustrative Studio Edition',
        tag: 'Studio Guide',
        motif: '❖',
        c1: '#83434D',
        c2: '#261414',
        ink: '#F3E5D5',
        foil: '#D6A66B'
      }
    ]
  }
};

window.BILLBOARD_FEATURED_COLLECTIONS = [
  {
    category: 'Tamil Literature',
    eyebrow: 'HERITAGE ARCHIVE',
    title: 'Sangam Verse Treasury',
    author: 'Classical Tamil Edition',
    description: 'Palm-leaf wisdom preserved in warm terracotta linen and antique gold leaf.',
    motif: '❦',
    c1: '#A64B32',
    c2: '#3A211B',
    ink: '#F3E5D5',
    foil: '#D6A66B'
  },
  {
    category: 'Fiction & Novels',
    eyebrow: 'COLLECTOR HARDCOVER',
    title: 'Lanterns of the Old Quarter',
    author: 'Modern Literary Fiction',
    description: 'Atmospheric storytelling crafted for late-evening reading under brass lamps.',
    motif: '❖',
    c1: '#8E3730',
    c2: '#2D1612',
    ink: '#F3E5D5',
    foil: '#D6A66B'
  },
  {
    category: 'Science & Technology',
    eyebrow: 'INNOVATION FOLIO',
    title: 'Architects of Tomorrow',
    author: 'Science & Computation',
    description: 'Exploring breakthroughs from algorithmic thinking to deep-space horizons.',
    motif: '◈',
    c1: '#4D6D74',
    c2: '#24282A',
    ink: '#F3E5D5',
    foil: '#D6A66B'
  },
  {
    category: 'History & Culture',
    eyebrow: 'CULTURAL MONOGRAPH',
    title: 'Chronicles of Southern Kingdoms',
    author: 'History & Architecture',
    description: 'Architectural plates and narratives tracing centuries of living heritage.',
    motif: '☸',
    c1: '#5C6C4B',
    c2: '#2B241B',
    ink: '#F3E5D5',
    foil: '#F3E5D5'
  },
  {
    category: "Children's Books",
    eyebrow: 'ILLUSTRATED FABLE',
    title: 'Tales Under the Banyan Shade',
    author: 'Young Readers Series',
    description: 'Vivid illustrated adventures nurturing curiosity, empathy, and wonder.',
    motif: '☀',
    c1: '#C47755',
    c2: '#4A261B',
    ink: '#F3E5D5',
    foil: '#F6D79A'
  },
  {
    category: 'Art & Creativity',
    eyebrow: 'GALLERY EDITION',
    title: 'Pigment, Clay & Gold Leaf',
    author: 'Fine Arts & Photography',
    description: 'A tactile tribute to visual craft, sketching, colour theory, and composition.',
    motif: '✿',
    c1: '#9A4E58',
    c2: '#3A211B',
    ink: '#F3E5D5',
    foil: '#D6A66B'
  }
];
