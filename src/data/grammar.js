// How each language builds the sentences of two games: the market stall ("two small green apples") and
// the puppet show ("The dog chases the cat"). These cannot be translated word by word: the order of the
// words differs, and a word changes its ending with the thing, the number and its place in the sentence
// (sl "mačka" but "Pes lovi mačko"; de "der Hund" but "den Hund"). The fixed words around them ("Can I
// have …, please?") are ordinary texts in i18n/<code>/*.tsv.
//
// Native reviewers: correct the words here.
import { lang } from '../core/i18n.js';

// ---------- market stall ----------
// order: where the words and the thing stand. article: true where a request without a number needs "a".
// Each thing: its noun, its number words and its describing words, in the form the request needs (the
// one asked for: accusative), for 1, 2 and 3 things (two forms: one and more; one form: never changes).
const STALL = {
  en: {
    order: ['n', 'size', 'colour', 'noun'],
    num: ['one', 'two', 'three'],
    apple: { noun: ['apple', 'apples'], big: ['big'], small: ['small'], red: ['red'], green: ['green'] },
    ball: { noun: ['ball', 'balls'], big: ['big'], small: ['small'], yellow: ['yellow'], blue: ['blue'] },
    gift: {
      noun: ['present', 'presents'],
      big: ['big'],
      small: ['small'],
      purple: ['purple'],
      orange: ['orange']
    }
  },
  sl: {
    order: ['n', 'size', 'colour', 'noun'],
    num: ['eno', 'dve', 'tri'],
    apple: {
      noun: ['jabolko', 'jabolki', 'jabolka'],
      big: ['veliko', 'veliki', 'velika'],
      small: ['malo', 'mali', 'mala'],
      red: ['rdeče', 'rdeči', 'rdeča'],
      green: ['zeleno', 'zeleni', 'zelena']
    },
    ball: {
      noun: ['žogo', 'žogi', 'žoge'],
      big: ['veliko', 'veliki', 'velike'],
      small: ['malo', 'mali', 'male'],
      yellow: ['rumeno', 'rumeni', 'rumene'],
      blue: ['modro', 'modri', 'modre']
    },
    gift: {
      noun: ['darilo', 'darili', 'darila'],
      big: ['veliko', 'veliki', 'velika'],
      small: ['malo', 'mali', 'mala'],
      purple: ['vijolično', 'vijolični', 'vijolična'],
      orange: ['oranžno', 'oranžni', 'oranžna']
    }
  },
  de: {
    order: ['n', 'size', 'colour', 'noun'],
    article: true,
    num: ['einen', 'zwei', 'drei'],
    apple: {
      noun: ['Apfel', 'Äpfel'],
      big: ['großen', 'große'],
      small: ['kleinen', 'kleine'],
      red: ['roten', 'rote'],
      green: ['grünen', 'grüne']
    },
    ball: {
      noun: ['Ball', 'Bälle'],
      big: ['großen', 'große'],
      small: ['kleinen', 'kleine'],
      yellow: ['gelben', 'gelbe'],
      blue: ['blauen', 'blaue']
    },
    gift: {
      num: ['ein', 'zwei', 'drei'],
      noun: ['Geschenk', 'Geschenke'],
      big: ['großes', 'große'],
      small: ['kleines', 'kleine'],
      purple: ['lila'],
      orange: ['oranges', 'orange']
    }
  },
  fr: {
    order: ['n', 'size', 'noun', 'colour'],
    article: true,
    num: ['un', 'deux', 'trois'],
    apple: {
      num: ['une', 'deux', 'trois'],
      noun: ['pomme', 'pommes'],
      big: ['grosse', 'grosses'],
      small: ['petite', 'petites'],
      red: ['rouge', 'rouges'],
      green: ['verte', 'vertes']
    },
    ball: {
      noun: ['ballon', 'ballons'],
      big: ['gros'],
      small: ['petit', 'petits'],
      yellow: ['jaune', 'jaunes'],
      blue: ['bleu', 'bleus']
    },
    gift: {
      noun: ['cadeau', 'cadeaux'],
      big: ['gros'],
      small: ['petit', 'petits'],
      purple: ['violet', 'violets'],
      orange: ['orange']
    }
  },
  es: {
    order: ['n', 'noun', 'colour', 'size'],
    article: true,
    num: ['una', 'dos', 'tres'],
    apple: {
      noun: ['manzana', 'manzanas'],
      big: ['grande', 'grandes'],
      small: ['pequeña', 'pequeñas'],
      red: ['roja', 'rojas'],
      green: ['verde', 'verdes']
    },
    ball: {
      noun: ['pelota', 'pelotas'],
      big: ['grande', 'grandes'],
      small: ['pequeña', 'pequeñas'],
      yellow: ['amarilla', 'amarillas'],
      blue: ['azul', 'azules']
    },
    gift: {
      num: ['un', 'dos', 'tres'],
      noun: ['regalo', 'regalos'],
      big: ['grande', 'grandes'],
      small: ['pequeño', 'pequeños'],
      purple: ['morado', 'morados'],
      orange: ['naranja']
    }
  },
  ro: {
    order: ['n', 'noun', 'colour', 'size'],
    article: true,
    num: ['un', 'două', 'trei'],
    apple: {
      noun: ['măr', 'mere'],
      big: ['mare', 'mari'],
      small: ['mic', 'mici'],
      red: ['roșu', 'roșii'],
      green: ['verde', 'verzi']
    },
    ball: {
      num: ['o', 'două', 'trei'],
      noun: ['minge', 'mingi'],
      big: ['mare', 'mari'],
      small: ['mică', 'mici'],
      yellow: ['galbenă', 'galbene'],
      blue: ['albastră', 'albastre']
    },
    gift: {
      noun: ['cadou', 'cadouri'],
      big: ['mare', 'mari'],
      small: ['mic', 'mici'],
      purple: ['mov'],
      orange: ['portocaliu', 'portocalii']
    }
  },
  sk: {
    order: ['n', 'size', 'colour', 'noun'],
    num: ['jedno', 'dve', 'tri'],
    apple: {
      noun: ['jablko', 'jablká'],
      big: ['veľké'],
      small: ['malé'],
      red: ['červené'],
      green: ['zelené']
    },
    ball: {
      num: ['jednu', 'dve', 'tri'],
      noun: ['loptu', 'lopty'],
      big: ['veľkú', 'veľké'],
      small: ['malú', 'malé'],
      yellow: ['žltú', 'žlté'],
      blue: ['modrú', 'modré']
    },
    gift: {
      num: ['jeden', 'dva', 'tri'],
      noun: ['darček', 'darčeky'],
      big: ['veľký', 'veľké'],
      small: ['malý', 'malé'],
      purple: ['fialový', 'fialové'],
      orange: ['oranžový', 'oranžové']
    }
  },
  hr: {
    order: ['n', 'size', 'colour', 'noun'],
    num: ['jednu', 'dvije', 'tri'],
    apple: {
      noun: ['jabuku', 'jabuke'],
      big: ['veliku', 'velike'],
      small: ['malu', 'male'],
      red: ['crvenu', 'crvene'],
      green: ['zelenu', 'zelene']
    },
    ball: {
      noun: ['loptu', 'lopte'],
      big: ['veliku', 'velike'],
      small: ['malu', 'male'],
      yellow: ['žutu', 'žute'],
      blue: ['plavu', 'plave']
    },
    gift: {
      num: ['jedan', 'dva', 'tri'],
      noun: ['poklon', 'poklona'],
      big: ['veliki', 'velika'],
      small: ['mali', 'mala'],
      purple: ['ljubičasti', 'ljubičasta'],
      orange: ['narančasti', 'narančasta']
    }
  }
};
// The plural on its own ("Teddy has presents too"), where it differs from the form after "three".
const MANY = { hr: { gift: 'poklone' } };

// ---------- puppet show ----------
// animals: the word on its card (the one who does it); the one it happens to; and, where the sentence
// can be turned round, the doer in the turned sentence (after "by"). A missing form is the first one.
// verbs: the doing word; and its form in a turned sentence (for a masculine and a feminine animal).
// turned: the sentence for ages 8–12 where the first word is not the one doing it. English, German,
// French, Spanish and Romanian use the passive. Slovenian, Slovak and Croatian rarely name the doer in a
// passive; they put the one it happens to first ("Mačko lovi pes"), and the ending shows who does what.
const PASSIVE = ['getter', 'is', 'verb', 'by', 'doer'];
const OBJECT_FIRST = ['getter', 'verb', 'doer'];
const PUPPETS = {
  en: {
    turned: PASSIVE,
    fixed: { is: 'is', by: 'by' },
    animals: {
      dog: ['dog'],
      cat: ['cat'],
      cow: ['cow'],
      duck: ['duck'],
      pig: ['pig'],
      frog: ['frog'],
      bear: ['bear'],
      mouse: ['mouse']
    },
    verbs: {
      sleeps: ['sleeps'],
      jumps: ['jumps'],
      dances: ['dances'],
      sings: ['sings'],
      chases: ['chases', 'chased'],
      pushes: ['pushes', 'pushed'],
      tickles: ['tickles', 'tickled'],
      hugs: ['hugs', 'hugged'],
      splashes: ['splashes', 'splashed'],
      washes: ['washes', 'washed']
    }
  },
  sl: {
    turned: OBJECT_FIRST,
    animals: {
      dog: ['pes', 'psa'],
      cat: ['mačka', 'mačko'],
      cow: ['krava', 'kravo'],
      duck: ['raca', 'raco'],
      pig: ['prašič', 'prašiča'],
      frog: ['žaba', 'žabo'],
      bear: ['medved', 'medveda'],
      mouse: ['miš']
    },
    verbs: {
      sleeps: ['spi'],
      jumps: ['skače'],
      dances: ['pleše'],
      sings: ['poje'],
      chases: ['lovi'],
      pushes: ['poriva'],
      tickles: ['žgečka'],
      hugs: ['objema'],
      splashes: ['škropi'],
      washes: ['umiva']
    }
  },
  de: {
    turned: ['getter', 'is', 'doer', 'verb'],
    fixed: { is: 'wird' },
    animals: {
      dog: ['der Hund', 'den Hund', 'vom Hund'],
      cat: ['die Katze', 'die Katze', 'von der Katze'],
      cow: ['die Kuh', 'die Kuh', 'von der Kuh'],
      duck: ['die Ente', 'die Ente', 'von der Ente'],
      pig: ['das Schwein', 'das Schwein', 'vom Schwein'],
      frog: ['der Frosch', 'den Frosch', 'vom Frosch'],
      bear: ['der Bär', 'den Bären', 'vom Bären'],
      mouse: ['die Maus', 'die Maus', 'von der Maus']
    },
    verbs: {
      sleeps: ['schläft'],
      jumps: ['springt'],
      dances: ['tanzt'],
      sings: ['singt'],
      chases: ['jagt', 'gejagt'],
      pushes: ['schubst', 'geschubst'],
      tickles: ['kitzelt', 'gekitzelt'],
      hugs: ['umarmt', 'umarmt'],
      splashes: ['bespritzt', 'bespritzt'],
      washes: ['wäscht', 'gewaschen']
    }
  },
  fr: {
    turned: PASSIVE,
    fixed: { is: 'est', by: 'par' },
    feminine: ['cow', 'frog', 'mouse'],
    animals: {
      dog: ['le chien'],
      cat: ['le chat'],
      cow: ['la vache'],
      duck: ['le canard'],
      pig: ['le cochon'],
      frog: ['la grenouille'],
      bear: ['l’ours'],
      mouse: ['la souris']
    },
    verbs: {
      sleeps: ['dort'],
      jumps: ['saute'],
      dances: ['danse'],
      sings: ['chante'],
      chases: ['poursuit', 'poursuivi', 'poursuivie'],
      pushes: ['pousse', 'poussé', 'poussée'],
      tickles: ['chatouille', 'chatouillé', 'chatouillée'],
      hugs: ['câline', 'câliné', 'câlinée'],
      splashes: ['éclabousse', 'éclaboussé', 'éclaboussée'],
      washes: ['lave', 'lavé', 'lavée']
    }
  },
  es: {
    turned: PASSIVE,
    fixed: { is: 'es', by: 'por' },
    feminine: ['cow', 'frog'],
    animals: {
      dog: ['el perro', 'al perro'],
      cat: ['el gato', 'al gato'],
      cow: ['la vaca', 'a la vaca'],
      duck: ['el pato', 'al pato'],
      pig: ['el cerdo', 'al cerdo'],
      frog: ['la rana', 'a la rana'],
      bear: ['el oso', 'al oso'],
      mouse: ['el ratón', 'al ratón']
    },
    verbs: {
      sleeps: ['duerme'],
      jumps: ['salta'],
      dances: ['baila'],
      sings: ['canta'],
      chases: ['persigue', 'perseguido', 'perseguida'],
      pushes: ['empuja', 'empujado', 'empujada'],
      // "hacer cosquillas" is several words and has no passive; the feather strokes instead.
      tickles: ['acaricia', 'acariciado', 'acariciada'],
      hugs: ['abraza', 'abrazado', 'abrazada'],
      splashes: ['salpica', 'salpicado', 'salpicada'],
      washes: ['lava', 'lavado', 'lavada']
    }
  },
  ro: {
    turned: PASSIVE,
    fixed: { is: 'este', by: 'de' },
    feminine: ['cat', 'cow', 'duck', 'frog'],
    animals: {
      dog: ['câinele', 'câinele', 'câine'],
      cat: ['pisica', 'pisica', 'pisică'],
      cow: ['vaca', 'vaca', 'vacă'],
      duck: ['rața', 'rața', 'rață'],
      pig: ['porcul', 'porcul', 'porc'],
      frog: ['broasca', 'broasca', 'broască'],
      bear: ['ursul', 'ursul', 'urs'],
      mouse: ['șoarecele', 'șoarecele', 'șoarece']
    },
    verbs: {
      sleeps: ['doarme'],
      jumps: ['sare'],
      dances: ['dansează'],
      sings: ['cântă'],
      chases: ['fugărește', 'fugărit', 'fugărită'],
      pushes: ['împinge', 'împins', 'împinsă'],
      tickles: ['gâdilă', 'gâdilat', 'gâdilată'],
      hugs: ['îmbrățișează', 'îmbrățișat', 'îmbrățișată'],
      splashes: ['stropește', 'stropit', 'stropită'],
      washes: ['spală', 'spălat', 'spălată']
    }
  },
  sk: {
    turned: OBJECT_FIRST,
    animals: {
      dog: ['pes', 'psa'],
      cat: ['mačka', 'mačku'],
      cow: ['krava', 'kravu'],
      duck: ['kačka', 'kačku'],
      pig: ['prasiatko'],
      frog: ['žaba', 'žabu'],
      bear: ['medveď', 'medveďa'],
      mouse: ['myška', 'myšku']
    },
    verbs: {
      sleeps: ['spí'],
      jumps: ['skáče'],
      dances: ['tancuje'],
      sings: ['spieva'],
      chases: ['naháňa'],
      pushes: ['strká'],
      tickles: ['šteklí'],
      hugs: ['objíma'],
      splashes: ['ostriekava'],
      washes: ['umýva']
    }
  },
  hr: {
    turned: OBJECT_FIRST,
    animals: {
      dog: ['pas', 'psa'],
      cat: ['mačka', 'mačku'],
      cow: ['krava', 'kravu'],
      duck: ['patka', 'patku'],
      pig: ['svinja', 'svinju'],
      frog: ['žaba', 'žabu'],
      bear: ['medvjed', 'medvjeda'],
      mouse: ['miš', 'miša']
    },
    verbs: {
      sleeps: ['spava'],
      jumps: ['skače'],
      dances: ['pleše'],
      sings: ['pjeva'],
      chases: ['lovi'],
      pushes: ['gura'],
      tickles: ['škaklja'],
      hugs: ['grli'],
      splashes: ['prska'],
      washes: ['pere']
    }
  }
};
export const GRAMMAR = { stall: STALL, puppets: PUPPETS };

// tests/i18n-browser.cjs replaces every text by a test translation; it does the same to these words.
const shown = w => (globalThis.__testWords ? globalThis.__testWords(w) : w);
/** The form for n things: [one, two, three], [one, more] or [always]. */
const form = (forms, n) => forms[Math.min(n, forms.length) - 1];
const stall = () => STALL[lang()] || STALL.en;
const puppets = () => PUPPETS[lang()] || PUPPETS.en;

/** Where the words of a request stand: 'n', 'size', 'colour' and 'noun' in order. */
export const stallOrder = () => stall().order;
/** One word of a request for n things: kind 'n' (value 1–3), 'size', 'colour' or 'noun'. */
export function stallWord(thing, kind, value, n = 1) {
  const g = stall();
  if (kind === 'n') return shown((g[thing].num || g.num)[value - 1]);
  return shown(form(g[thing][kind === 'noun' ? 'noun' : value], n));
}
/** "a" before a request without a number, in a language that needs it ('' in the others). */
export const stallArticle = thing => (stall().article ? stallWord(thing, 'n', 1) : '');
/** The things on their own, as something Teddy has ("presents"). */
export const stallMany = thing =>
  MANY[lang()]?.[thing] ? shown(MANY[lang()][thing]) : stallWord(thing, 'noun', '', 3);
/** A whole request in words: "two small green apples". */
export const stallPhrase = (thing, x) =>
  stallOrder()
    .map(k => stallWord(thing, k, k === 'n' ? x.n : x[k], x.n))
    .join(' ');

const QUOTES = {
  en: '“”',
  sl: '»«',
  de: '„“',
  fr: ['« ', ' »'],
  es: '«»',
  ro: '„”',
  sk: '„“',
  hr: '„”'
};
/** The sentence in the language's own quotation marks. */
export const quoted = s => QUOTES[lang()][0] + s + QUOTES[lang()][1];

/** The places of a sentence for a round, in order ('is' and 'by' are fixed words). */
export const frame = (solo, turned) =>
  solo ? ['doer', 'verb'] : turned ? puppets().turned : ['doer', 'verb', 'getter'];
/** A fixed word between the places (“is”, “by”). */
export const fixedWord = place => shown(puppets().fixed[place]);
export const isFixed = place => place === 'is' || place === 'by';
/**
 * An animal or doing word as it is written in a place of the sentence (with no place: as on its card).
 * getter: the animal it happens to, which a doing word agrees with in some languages.
 */
export function puppetWord(id, { place = '', turned = false, getter = '' } = {}) {
  const g = puppets(),
    animal = g.animals[id];
  if (animal) {
    // In a passive the one it happens to is the subject, so it keeps its first form.
    const objectFirst = !g.turned.includes('is');
    if (place === 'getter') return shown(turned && !objectFirst ? animal[0] : animal[1] || animal[0]);
    if (place === 'doer' && turned) return shown(animal[2] || animal[0]);
    return shown(animal[0]);
  }
  const verb = g.verbs[id];
  if (!turned || !verb[1]) return shown(verb[0]);
  return shown((g.feminine?.includes(getter) && verb[2]) || verb[1]);
}
