// Research sources behind each game, shown to grown-ups in the "Why?" panel. Each entry: the citation as
// it is written in docs/evidence.md, and a link to the study or report. Games without a direct study
// link still show their evidence note (from goals.js), which says how strong the evidence is.
const NCAEP = ['NCAEP report, 2020', 'https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf'];
const HUME = ['Hume et al., 2021 (NCAEP review)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/'];
const NRP = ['National Reading Panel', 'https://www.nichd.nih.gov/publications/pubs/nrp/findings'];
const WORDS = ['Marulis & Neuman, 2010', 'https://journals.sagepub.com/doi/10.3102/0034654310377087'];
const MATHS = ['Building Blocks (What Works Clearinghouse)', 'https://ies.ed.gov/ncee/WWC/Study/63798'];
const AAC = ['Biggs, Carter & Gilson, 2018', 'https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132'];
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
  'monster-maker': [WORDS],
  'rhyme-pond': [NRP],
  'garden-robot': [],
  'window-mosaic': [['Melby-Lervåg & Hulme, 2013', 'https://doi.org/10.1037/a0028228'], CORTESE],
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
