# Translation glossary and review notes

The play app (index.html), the grown-ups area and the privacy page are translated into Slovenščina (sl),
Deutsch (de), Français (fr), Español (es), Română (ro), Slovenčina (sk) and Hrvatski (hr). The translations
were written without a native speaker and **are still being checked**; the app says so in the language
picker. Native reviewers: please correct `i18n/<code>/*.tsv` directly (one `id<TAB>text` line per text; the
English is in `i18n/keys.tsv` under the same id) and keep every `{placeholder}`.

Not translated on purpose: the classic library (`classic.html`), and the letter-sound, word-building, rhyme,
word-meaning and puppet-show games, which are built on English spelling, sounds and grammar. They are hidden
in other languages and the grown-ups area explains why.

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

Names of the friends (Maja, Leo, Mia, Sam, Ava, Noah, Zara, Ben, Lily) are not translated. Because they
are inserted as `{name}`, sentences avoid case endings on them (for example sl “{name} – igre” rather
than a possessive).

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
- Speech uses whatever voice for the language the device has; this was not tested on real devices.

## Inserted words (src/data/terms.js) and the sentences around them

Colour and shape words are translated once and inserted into many sentences. So they agree with the most
common noun they meet (block / bead / colour):

- sl, sk, hr: colour adjectives in the feminine singular (rdeča / červená / crvena: kocka, barva).
- fr, es, ro: masculine singular after the noun (le cube rouge, el bloque rojo, cubul roșu).
- de: capitalised colour nouns (Rot, Blau), so they read alone and after a colon (“Klotz: Rot”).

Sentences that insert a word where a case ending would be needed use a colon instead
(sl “Tapni: {0}.”, de “Tippe auf: {0}.”).
