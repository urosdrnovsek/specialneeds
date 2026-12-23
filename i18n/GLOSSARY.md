# Translation glossary and review notes

The play app (index.html), the grown-ups area and the privacy page are translated into Slovenščina (sl),
Deutsch (de), Français (fr), Español (es), Română (ro), Slovenčina (sk) and Hrvatski (hr). The translations
were written without a native speaker and **are still being checked**; the app says so in the language
picker. Native reviewers: please correct `i18n/<code>/*.tsv` directly (one `id<TAB>text` line per text; the
English is in `i18n/keys.tsv` under the same id) and keep every `{placeholder}`.

Not translated on purpose: the classic library (`classic.html`), the reading area and the word files
game, built on English spelling, sounds and word parts (`ENGLISH_ONLY` in `src/data/goals.js`). They are hidden in other languages and the grown-ups area explains why.

## Files

- `i18n/keys.tsv`: every English text with its id, written by `node scripts/i18n.cjs` (do not edit).
- `i18n/<code>/01–06.tsv`: the texts of the app, grown-ups area, goals and teaching notes.
- `i18n/<code>/07.tsv`: the 1,136 picture-word names (`w:` ids), in the base form.
- `dist/privacy-i18n.js`: the privacy notice (one object per language, HTML allowed for `<b>` and links).
  It shows a line saying the translation awaits review, with a link to the English.

`node scripts/i18n.cjs` prints how many texts each language has; `--todo <code> --texts|--vocab` lists the
missing ones. `npm run check` fails if a translation's `{placeholders}` differ from the English or its id no
longer exists, and reports (without failing) texts that are not translated yet: those show in English.
`node tests/i18n-browser.cjs` plays the games with a test translation and reports any English left on screen;
`tests/next-browser.cjs` checks that every text of the privacy notice is replaced in each language.

- `i18n/<code>/natural/sentences.tsv`: natural versions of the game sentences that have a word put into them,
  for example sl `83693d82` “Ali najdeš {0:acc}?”. The name after the colon is the form the word needs.
- `i18n/<code>/natural/forms.tsv`: the forms of each word, `word<TAB>form=word<TAB>…` (žoga → `acc=žogo`).
  Form names: `acc` object of the sentence (with its article in de), `the` / `a` with the article (fr, es, ro;
  `a` also de), `nom` subject with its article (de), `to` / `in` / `by` a place with its preposition, `gen`
  after a negative (sl), `one`, `many`, `des`, `big`, `small`, `two`, `plural`, `as`, `other`, `no`: see where
  sentences.tsv uses them. A capital (`{0:Acc}`) starts the sentence; `{0:Word}` is the word unchanged.
  `with` “with …” or “without …” with its preposition (sl `rogovi` → `z rogovi`), `your`, `every`, `get` something
  to buy, `of` what someone is afraid of, `into` / `onto`, `when` a body clue as a clause, `helps`, `monster`
  the monster’s colour, `eins` one of it as the subject (de), `go` a direction (de), `body` (es).
  `xone` / `xtwo` / `xfew` / `xother` the word after a number (sl 1 `žoga`, 2 `žogi`, 3 `žoge`, 5 `žog`; `yone`,
  `yfew` as an object where that differs: „imaš 1 žogo“). Friends' names have `dat`, `acc`, `gen` and `with`
  (Mia → Mii, Mio, Mie, z Mio; ro `help`, `move`, `push`, `pull` with “-l pe / -o pe”); a child's own name has
  no forms, so its sentences stay plain. Numbers have `stars`, `pairs`, `diffs`, `all` (sl 5 → vseh 5 zvezd).
  `is` a colour of a masculine thing, `light` of the traffic light, `was` / `new` / `full` / `back` / `end`: see
  the sentences that use them.
  If a word has no such form, the app shows the plain sentence from `01–08.tsv` (with its colon), so both
  versions need to be right. `npm run test:i18n:natural` plays the games and lists any word without a form.
- `i18n/<code>/08.tsv`: the market stall, the puppet show and the page description (`src/data/page.js`).
- `src/data/grammar.js`: the words those two games put together into sentences, with their endings and order
  in each language. Correct a wrong ending or a better verb there. English, de, fr, es and ro turn the
  sentence round with the passive (ages 8–12); sl, sk and hr put the one it happens to first (»Mačko lovi
  pes«), because a passive that names the doer is rare there. es uses *acariciar* for the feather
  (*hacer cosquillas* has no passive). `npm run test:i18n:grammar` checks every sentence is complete and
  that swapping the animals always changes it.
- `dist/<code>.html` and `dist/manifest.<code>.webmanifest`: each language's own page and install file, written
  by `npm run build:next`. Share `sl.html` (and so on) to open the app in that language on a first visit; a
  search result or shared link then shows that language's description.
- `docs/trial-kit/` and `docs/reviewer-guide/`: the guides for trying and reviewing the app, one file per
  language. Screen names in bold must match the app's texts.

## How the texts address people

| | Child-facing (games, rewards, entrance) | Adult-facing (grown-ups area, goal descriptions, teaching notes) |
| --- | --- | --- |
| sl | ti (tikanje) | vi (vikanje: »Izberite«) |
| de | du | Sie |
| fr | tu | vous |
| es | tú | tú (Spain); «tu hijo o hija» |
| ro | tu | dumneavoastră (»alegeți«) |
| sk | ty | vy (»Vyberte«) |
| hr | ti | vi (»Odaberite«) |

“Your child” is written neutrally where the language allows (sl otrok, de Ihr Kind, fr votre enfant, es tu
hijo o hija, ro copilul dumneavoastră, sk vaše dieťa, hr vaše dijete).

Names of the friends (Leo, Mia, Sam, Ava, Noah, Zara, Ben, Lily) are not translated, but get their case
endings from `forms.tsv`. A child's own name can be anything, so sentences with it avoid case endings (for
example sl “{name} – igre” rather than a possessive).

## Terms

| English | sl | de | fr | es | ro | sk | hr |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Teddy (the bear) | Medo | Teddy | Nounours | Osito | Ursulețul | Macko | Medo |
| grown-up | odrasli | Erwachsene(r) | adulte | adulto | adult | dospelý | odrasla osoba |
| Grown-ups (area) | Za odrasle | Für Erwachsene | Espace adultes | Para adultos | Pentru adulți | Pre dospelých | Za odrasle |
| goal | cilj | Ziel | objectif | objetivo | obiectiv | cieľ | cilj |
| target (item practised) | ciljna vsebina | Übungsinhalt | cible | contenido | țintă | cieľová položka | ciljna stavka |
| session | vadba | Übungseinheit | séance | sesión | sesiune | cvičenie | vježba |
| turn (one round) | krog | Runde | tour | turno | rundă | kolo | krug |
| hint | namig | Hinweis | indice | pista | indiciu | nápoveda | nagovještaj |
| glow hint | svetleči namig | Leucht-Hinweis | indice lumineux | pista luminosa | indiciu luminos | svetelná nápoveda | svjetleći nagovještaj |
| treat (end reward) | nagrada | Belohnung | récompense | premio | recompensă | odmena | nagrada |
| star | zvezdica | Stern | étoile | estrella | steluță | hviezdička | zvjezdica |
| Circle of friends | Krog prijateljev | Freundeskreis | Le cercle des amis | El círculo de amigos | Cercul prietenilor | Kruh priateľov | Krug prijatelja |
| Explorer games | Raziskovalne igre | Entdeckerspiele | Jeux d’explorateur | Juegos de exploración | Jocuri de explorator | Objaviteľské hry | Istraživačke igre |
| Mission lab | Laboratorij misij | Missionslabor | Labo des missions | Laboratorio de misiones | Laboratorul misiunilor | Laboratórium misií | Laboratorij misija |
| Child settings | Nastavitve za otroka | Kindeinstellungen | Réglages de l’enfant | Ajustes del niño | Setările copilului | Nastavenia dieťaťa | Postavke djeteta |
| Grown-up controls | Upravljanje za odrasle | Steuerung für Erwachsene | Commandes adulte | Controles del adulto | Comenzi pentru adult | Ovládanie pre dospelých | Kontrole za odrasle |
| classic library | klasična knjižnica | klassische Bibliothek | bibliothèque classique | biblioteca clásica | biblioteca clasică | klasická knižnica | klasična knjižnica |
| Voice on / off | Glas vklopljen / izklopljen | Stimme an / aus | Voix activée / coupée | Voz activada / desactivada | Voce pornită / oprită | Hlas zapnutý / vypnutý | Glas uključen / isključen |

## Counts

Counts are written as JSON with the language's plural forms (`Intl.PluralRules`): sl one/two/few/other,
de/fr/es one/other, ro one/few/other (“20 de …” in other), sk one/few/other, hr one/few/other.

## Known limits for reviewers

- Picture words (`w:` ids) are shown alone or after a number with “×”, so they are given in the base form.
- Inserted words (colours, sizes, picture names) cannot agree in gender or case with the sentence around
  them. Sentences were written to keep the inserted word in a neutral position (after a colon, or as the
  subject) where possible; please flag any that still read badly.
- No computer voice in sl, hr, sk and ro (`tts: false` in `src/core/i18n.js`): the browsers' voices for them
  do not sound good enough yet. The words stay on screen, the voice switches are hidden, and Child settings
  explains why; a grown-up's own recordings still play. de, fr and es use an on-device voice when the device
  has one; this was not tested on real devices.

## Inserted words (src/data/terms.js) and the sentences around them

Colour and shape words are translated once and inserted into many sentences. So they agree with the most
common noun they meet (block / bead / colour):

- sl, sk, hr: colour adjectives in the feminine singular (rdeča / červená / crvena: kocka, barva).
- fr, es, ro: masculine singular after the noun (le cube rouge, el bloque rojo, cubul roșu).
- de: capitalised colour nouns (Rot, Blau), so they read alone and after a colon (“Klotz: Rot”).

Sentences that insert a word where a case ending would be needed use a colon instead
(sl “Tapni: {0}.”, de “Tippe auf: {0}.”). The ones children meet most in the games also have a natural
version (“Tapni {0:acc}.” → »Tapni žogo.«) in `natural/sentences.tsv`; see Files above.

## Other conventions

- Leading and trailing spaces of the English are kept by the build, whatever the translation file has.
- Numbers with a decimal use the decimal comma in every language but English (2,5); negative numbers on the
  number track are spoken with the language's word for minus.
- Abbreviations: AAC is AAC (sl, en), UK (de), CAA (fr, es, ro), AAK (sk), PK (hr); CBT is KVT (sl, de), TCC
  (fr, es, ro), KBT (sk, hr).
- The spinner is vrtavka / Kreisel / roue / ruleta / roata / koleso / kolo.
- Game titles that are names keep the English pun where it works (Robo-Chef) and are otherwise translated
  (Fair share picnic: Pravični piknik / Faires Picknick / Pique-nique du partage / Picnic del reparto justo /
  Picnicul împărțirii corecte / Spravodlivý piknik / Piknik pravedne podjele).
- Past tense about a named friend or the child avoids gendered endings where the language allows (sl, sk,
  hr, ro use present or impersonal forms); where it does not, the masculine generic is used for the child.
- Research citations (author, year, NCAEP, EEF) stay as in English.

## Long words

- The app does not hyphenate automatically (beginning readers should see whole words). A word longer than
  its box wraps inside it rather than running out of it; a card in a row that can wrap (feelings, beads,
  story choices, café counter, routine cards and slots) grows to its longest word instead.
- Some long words carry a soft hyphen (U+00AD) in the translation file, so on a phone they break there
  with a hyphen:
  - German: Lebensmittel­einkauf, Schnecken­rennen, Gefühls­thermometer,
    Nachmittags­planer, Forscher­rucksack, Schwimm­stunde, Haus­aufgaben, Fußball­training,
    Geburtstags­party, Geburtstags­kuchen, runter­gefallen, Morgen­kreis, Mittag­essen,
    Werkzeug­kasten, Schrauben­zieher, Aufmerksamkeits­schwierigkeiten, Spielzeug­laden,
    Geschichten­zeit, Monster­werkstatt, Weichen­wechsel, Sorgen­gläser, Signal­scanner,
    Gedanken­detektiv, Partner­gestütztes, Schul­aufführung, Musik­lehrerin, Freund­lichkeits­café,
    Wachsmal­stiften, ausge­schnitten; the picture names Spiel­zeug­auto,
    Hand­puppe, Luft­ballon, Kleider­schrank.
  - French: d’anni­versaire, anni­versaire, d’explo­rateur, écla­boussures; the picture names marion­nette, bau­druche.
  - Spanish: preocu­paciones, pensa­mientos, pensa­miento, Lanza­miento; the picture name mario­neta.
  - Romanian: Antre­nament, explora­torului, Constru­iește, învăță­toarea; the picture name
    mario­netă.
  - Slovenian: Sestav­ljanke, Raziskoval­čev, Telo­vadba, priprav­ljena, rojstno­dnevno; the picture name medve­dek.
  - Slovak: prieskum­níka, Nepod­poruje, narodeni­novú.
  - Croatian: poslije­podneva, priprem­ljena, pre­mokro, rođen­dansku; the picture name medvje­dić.
- Soft hyphens are invisible unless the word breaks, are never spoken, are not part of a recording's
  name, and the grown-ups' picture search ignores them.
- Shorter wording chosen to fit a phone: Day Planner events sl Rojstni dan, sk Oslava narodenín, hr
  Rođendan, fr Séance de foot, es Entreno de fútbol, ro Ambalează cadoul; café lines sl Torta za rojstni
  dan, sk Torta na narodeniny and Všetci niečo robia; Change of Plan blocks es Bloques, fr Cubes, and its
  closed places fr Fermée and Occupée; the toy car sl avto (also avto za punčko); the toolbar's
  Finished es Listo.
- Two checks measure the real translations, in DejaVu Sans (tests/i18n-font.cjs): it is wider than the
  phones' own fonts, so what fits in it has room to spare there, and the result is the same on every
  machine. Each word is measured where the page draws it. It must stay inside the border of its label
  and of the card or button it is on (it may use their padding). Both checks run on GitHub (the
  long-words job) beside the main tests.
  - `npm run test:i18n:fit` opens the entrance, a friend's card, the grown-ups area, All games and every
    game in every language at 320 and 390 px and lists words that run past their box or are split in the
    middle, cut-off text and sideways scrolling. English is checked too, so layout problems are told
    apart from translation ones. About a quarter of an hour.
  - `npm run test:i18n:words`: the games choose their content at random, so one visit shows only some of
    the words a box can hold. For the small boxes (a school-day card, an afternoon event or task, a toy
    on the talking board, a calming thing, a thing to sort, a café guest's words or counter item, a paint
    pot, a toy or place in the light game, a story-map slot) it puts every text the game can show into
    the real box and checks it fits with 2px to spare. A few minutes. Add a box here when a new game
    shows chosen words in a small space.
  - A reviewer who shortens a word should prefer a shorter everyday word over a soft hyphen.
