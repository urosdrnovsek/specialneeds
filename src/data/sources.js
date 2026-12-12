// Research sources behind each game, shown to grown-ups in the "Why?" panel. Each entry: the citation as
// it is written in docs/evidence.md, and a link to the study or report. Games without a direct study
// link still show their evidence note (from goals.js), which says how strong the evidence is.
const NCAEP = ['NCAEP report, 2020', 'https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf'];
const HUME = ['Hume et al., 2021 (NCAEP review)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/'];
const NRP = ['National Reading Panel', 'https://www.nichd.nih.gov/publications/pubs/nrp/findings'];
const WORDS = ['Marulis & Neuman, 2010', 'https://journals.sagepub.com/doi/10.3102/0034654310377087'];
const MATHS = ['Building Blocks (What Works Clearinghouse)', 'https://ies.ed.gov/ncee/WWC/Study/63798'];
const AAC = ['Biggs, Carter & Gilson, 2018', 'https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132'];
const WWC_READ = [
  'Foorman et al., 2016 (What Works Clearinghouse foundational reading guide)',
  'https://ies.ed.gov/ncee/wwc/PracticeGuide/21'
];
const SCIP = [
  'Adams et al., 2012 (Social Communication Intervention Project)',
  'https://doi.org/10.1111/j.1460-6984.2011.00146.x'
];
const CORTESE = ['Cortese et al., 2015', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4382075'];

export const SOURCES = {
  'know-things': [WORDS],
  'know-food': [WORDS],
  'know-animals': [WORDS],
  'spy-clues': [WORDS],
  'in-on-under': [
    ['Overview of teaching position words', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921']
  ],
  'ask-want': [AAC],
  'ask-more': [AAC],
  routines: [NCAEP],
  letters: [NRP],
  'build-words': [NRP],
  'word-detective': [WWC_READ, NRP],
  'first-sounds': [NRP],
  'sound-boxes': [NRP],
  'remember-plan': [
    ['Waterman et al., 2017', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5529483'],
    ['Gathercole et al., 2019', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4232921/']
  ],
  'calm-breathe': [['Review of slow breathing', 'https://pubmed.ncbi.nlm.nih.gov/35704507/']],
  'calm-choose': [NCAEP],
  'count-5': [MATHS],
  'count-10': [MATHS],
  patterns: [MATHS],
  'spot-diff': [
    CORTESE,
    ['Bruhn, McDaniel & Kreigh, 2020', 'https://journals.sagepub.com/doi/10.3102/0034654319857038']
  ],
  'star-grid': [['Melby-Lervåg & Hulme, 2013', 'https://doi.org/10.1037/a0028228'], CORTESE],
  pairs: [CORTESE, ['Cortese et al., 2023 update', 'https://link.springer.com/10.1038/s41380-023-02000-7']],
  feelings: [['Review of emotion recognition training', 'https://pubmed.ncbi.nlm.nih.gov/34974069']],
  'star-hunt': [
    ['Bruhn, McDaniel & Kreigh, 2020', 'https://journals.sagepub.com/doi/10.3102/0034654319857038'],
    CORTESE
  ],
  'pack-bag': [
    NCAEP,
    ['IRIS Center: self-management', 'https://iris.peabody.vanderbilt.edu/module/ef2/cresource/q1/p08/']
  ],
  'number-track': [
    ['Ramani & Siegler, 2008', 'https://pubmed.ncbi.nlm.nih.gov/18801120/'],
    ['What Works Clearinghouse review', 'https://ies.ed.gov/ncee/WWC/Study/73725']
  ],
  'social-words': [NCAEP],
  'move-plan': [
    [
      'Blank et al., 2019 (international DCD recommendations)',
      'https://onlinelibrary.wiley.com/doi/10.1111/dmcn.14132'
    ],
    ['CO-OP review', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9082975']
  ],
  'ask-help': [NCAEP, ['Tiger, Hanley & Bruzek, 2008', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/']],
  'ask-clarify': [['Dollaghan & Kaston, 1986', 'https://doi.org/10.1044/jshd.5103.264']],
  'ask-break': [NCAEP, ['Tiger, Hanley & Bruzek, 2008', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/']],
  'story-time': [
    [
      'National Early Literacy Panel, 2008',
      'https://www.nichd.nih.gov/publications/pubs/Documents/NELPReport09.pdf'
    ],
    ['Mol et al., 2008', 'https://doi.org/10.1080/10409280701838603']
  ],
  'watch-do': [NCAEP, HUME],
  'ten-frame': [MATHS, ['Jordan et al., 2012', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4389641']],
  'story-retell': [],
  'change-of-plan': [HUME, NCAEP],
  'barrier-build': [SCIP],
  'tell-my-day': [
    [
      'Favot, Carter & Stephenson, 2021 (oral narrative intervention review; search)',
      'https://scholar.google.com/scholar?q=Favot+Carter+Stephenson+2021+oral+narrative+intervention'
    ]
  ],
  'feelings-scale': [
    ['Sukhodolsky et al., 2013', 'https://pubmed.ncbi.nlm.nih.gov/24167175/'],
    ['A later review', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131']
  ],
  'take-turns': [HUME],
  'backpack-hunt': [['Melby-Lervåg & Hulme, 2013', 'https://doi.org/10.1037/a0028228'], CORTESE],
  'build-plan': [NCAEP, HUME],
  'worry-jars': [['Sukhodolsky et al., 2013', 'https://pubmed.ncbi.nlm.nih.gov/24167175/']],
  'comic-chat': [HUME],
  'market-stall': [HUME],
  'coin-shop': [MATHS],
  'treasure-map': [
    ['Overview of teaching position words', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921']
  ],
  'sound-bridge': [NRP],
  'signal-scan': [HUME, ['Melby-Lervåg & Hulme, 2013', 'https://doi.org/10.1037/a0028228']],
  'kind-cafe': [HUME],
  'robo-chef': [AAC],
  'body-clues': [['Sukhodolsky et al., 2013', 'https://pubmed.ncbi.nlm.nih.gov/24167175/']],
  'fair-share': [MATHS],
  'enough-for-everyone': [
    [
      'Assisting Students Struggling with Mathematics (What Works Clearinghouse practice guide, 2021)',
      'https://ies.ed.gov/ncee/wwc/PracticeGuide/26'
    ],
    MATHS
  ],
  'monster-maker': [WORDS],
  'rhyme-pond': [NRP],
  'garden-robot': [],
  'window-mosaic': [['Melby-Lervåg & Hulme, 2013', 'https://doi.org/10.1037/a0028228'], CORTESE],
  'snail-race': [
    [
      'Siegler & Ramani, 2009',
      'https://www.cmu.edu/dietrich/psychology/cs/research-teaching/docs/SieglerBoardGamesCDPerp2009.pdf'
    ],
    ['What Works Clearinghouse: linear board game trial', 'https://ies.ed.gov/ncee/WWC/Study/73725'],
    [
      'Klein, Beishuizen & Treffers, 1998',
      'https://www.fisme.science.uu.nl/publicaties/literatuur/1998_Klein_0-201.pdf'
    ]
  ],
  'word-chain': [
    [
      'McCandliss et al., 2003 (Word Building)',
      'https://sites.pitt.edu/~perfetti/PDF/Focusing%20attention%20decoding%20children%20with%20poor%20reading-%20MCandlis%20et%20al..pdf'
    ],
    NRP
  ],
  'puppet-show': [
    ['Balthazar, Ebbels & Zwitserlood, 2020', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7225018']
  ],
  'teddy-look': [
    [
      'Wellman et al., 2002 (thought bubbles)',
      'https://research-portal.st-andrews.ac.uk/en/publications/thought-bubbles-help-children-with-autism-acquire-an-alternative-/'
    ],
    [
      'Cochrane review: theory-of-mind interventions',
      'https://www.cochrane.org/evidence/CD008785_review-evidence-use-interventions-people-autism-spectrum-disorder-based-psychological-model-theory'
    ]
  ],
  'brave-steps': [
    ['Review of exposure in CBT for autistic youth', 'https://link.springer.com/10.1007/s40489-023-00397-z'],
    [
      'Facing Your Fears evidence summary',
      'https://researchautism.org/wp-content/uploads/2025/09/Evidence-for-FYF.pdf'
    ]
  ],
  'switch-sort': [['Diamond & Lee, 2011', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3159917/']],
  'word-web': [
    [
      'Ebbels et al., 2012 (randomised trial)',
      'https://discovery.ucl.ac.uk/id/eprint/1516139/3/Ebbels_accepted%20WFD%20study%20Ebbels%20et%20al.pdf'
    ],
    [
      'Best et al., 2021',
      'https://discovery.ucl.ac.uk/10115331/3/Best_Cortex%20Best%20et%20al%20accepted%20version%20Nov%202020.pdf'
    ]
  ],
  'light-toys': [
    [
      'Red Light, Purple Light (IES project)',
      'https://ies.ed.gov/use-work/awards/red-light-purple-light-developing-self-regulation-intervention-children-risk-school-difficulty'
    ],
    ['McClelland et al., 2019 trial', 'https://www.frontiersin.org/articles/10.3389/fpsyg.2019.02365/full']
  ],
  'day-planner': [NCAEP, HUME],
  'thought-detective': [
    ['Sukhodolsky et al., 2013', 'https://pubmed.ncbi.nlm.nih.gov/24167175/'],
    ['A later review', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131']
  ],
  'group-chat': [HUME],
  'lost-desk': [HUME],
  'party-budget': [MATHS],
  'word-files': [WORDS],
  'word-lab': [NRP]
};
