'use strict';
// Recognizable everyday objects, rather than generic symbols. No printed word labels in play.
const objectPictures = {};
const objectColors = {
  ink: '#46534b',
  steel: '#c6d2d6',
  steelDark: '#95a9b0',
  shine: '#f5f9f9',
  green: '#79a193',
  blue: '#8caec1',
  red: '#d98c78',
  yellow: '#e7c66e',
  wood: '#ba9167'
};
const shapeRect = (x, y, w, h, fill, r = 5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const shapeCircle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
objectPictures.spoon = () =>
  `<g transform="rotate(22 60 60)"><path d="M60 7C43 7 37 24 41 39C44 49 53 53 55 61L53 105Q52 114 60 115Q68 114 67 105L65 61C67 53 76 49 79 39C83 24 77 7 60 7Z" fill="#c6d2d6"/><path d="M60 12C48 12 43 25 46 36C48 44 54 49 60 49C66 49 72 44 74 36C77 25 72 12 60 12Z" fill="#a9bcc3" stroke-width="1.5"/><path d="M51 19Q44 31 52 40M59 63L57 105" stroke="#f8fcfc" stroke-width="3" fill="none"/><path d="M64 65L65 105" stroke="#acbfc5" stroke-width="1.5" fill="none"/></g>`;
objectPictures.fork = () =>
  `<g transform="rotate(20 60 60)"><path d="M42 8V35Q42 47 55 53L53 105Q53 114 60 115Q67 114 67 105L65 53Q78 47 78 35V8H72V32H66V8H60V32H54V8H48V32H47V8Z" fill="#c6d2d6"/><path d="M58 58L57 105" stroke="#f8fcfc" stroke-width="3" fill="none"/></g>`;
objectPictures.plate = () =>
  `<ellipse cx="60" cy="72" rx="48" ry="34" fill="#e6eceb"/><ellipse cx="60" cy="66" rx="48" ry="34" fill="#fbfbf3"/><ellipse cx="60" cy="66" rx="35" ry="23" fill="#e8efed" stroke="#a9bcb6" stroke-width="1.6"/><path d="M23 56Q42 35 74 43" fill="none" stroke="white" stroke-width="4"/>`;
objectPictures.bowl = objectPictures.emptybowl = () =>
  `<path d="M14 47Q21 101 60 103Q99 101 106 47Z" fill="#8fb3b9"/><ellipse cx="60" cy="47" rx="46" ry="17" fill="#dbe9e7"/><ellipse cx="60" cy="48" rx="35" ry="10" fill="#a3c3c8" stroke-width="1.3"/><path d="M29 68Q34 86 47 91" fill="none" stroke="#c9dfdc" stroke-width="4"/>`;
objectPictures.fullbowl = () =>
  objectPictures.bowl() +
  `<ellipse cx="60" cy="47" rx="34" ry="10" fill="#e8c96e" stroke-width="1"/>${[30, 47, 64, 80].map((x, i) => shapeCircle(x, 43 + (i % 2) * 5, 5, ['#dc9f6f', '#a0b375', '#ddb45d'][i % 3])).join('')}`;
objectPictures.bottle = () =>
  `<path d="M45 19H75V35Q91 46 91 63V103Q91 111 82 111H38Q29 111 29 103V63Q29 46 45 35Z" fill="#deecec"/><path d="M34 67H86V102Q86 106 81 106H39Q34 106 34 102Z" fill="#9fc5d2" stroke="none"/>${shapeRect(43, 8, 34, 15, '#7695b0', 3)}<path d="M38 51V93M49 12H70" stroke="#fbffff" stroke-width="3" fill="none"/>`;
objectPictures.pan = () =>
  `<g transform="rotate(-25 60 60)"><path d="M66 48L105 18Q112 15 115 22Q116 25 110 30L76 62" fill="#ba9167"/><ellipse cx="43" cy="75" rx="35" ry="29" fill="#606e6c"/><ellipse cx="43" cy="69" rx="35" ry="27" fill="#82908c"/><ellipse cx="43" cy="69" rx="26" ry="19" fill="#4c5b58" stroke="#b5c2bd" stroke-width="2"/><path d="M21 63Q39 47 60 58" stroke="#8c9c96" stroke-width="2" fill="none"/></g>`;
objectPictures.pot = () =>
  `<path d="M27 43H94V91Q92 104 61 105Q30 104 27 91Z" fill="#a8bcc2"/><path d="M28 52H12V70H28M94 52H108V70H94" fill="none" stroke-width="6"/><ellipse cx="60" cy="43" rx="35" ry="12" fill="#dbe5e5"/><path d="M29 40Q61 17 93 40Z" fill="#bfcfd3"/>${shapeRect(49, 24, 23, 9, '#6d8589', 4)}<path d="M35 60V86" stroke="#e5eeee" stroke-width="4"/>`;
objectPictures.kettle = () =>
  `<path d="M32 50Q60 33 86 50L97 91Q92 107 60 108Q26 105 24 92Z" fill="#7fa59b"/><path d="M83 55Q117 29 111 73L96 84" fill="none" stroke="#587e76" stroke-width="10"/><path d="M29 67L9 45L7 62L26 90" fill="#7fa59b"/><ellipse cx="59" cy="48" rx="28" ry="9" fill="#bad0c5"/>${shapeRect(49, 30, 20, 11, '#577b71')}<path d="M37 65L32 87" fill="none" stroke="#bfd7cc" stroke-width="4"/>`;
objectPictures.paintbrush = () =>
  `<g transform="rotate(25 60 60)"><path d="M55 45L49 103Q48 113 56 115Q63 114 63 105L65 45Z" fill="#d7ac6b"/>${shapeRect(51, 37, 17, 21, '#b5c8ca', 2)}<path d="M51 38Q44 12 60 5Q73 14 69 38Z" fill="#996f52"/><path d="M52 28Q58 30 69 26L69 38H51Z" fill="#7a9f92" stroke="none"/><path d="M56 65L53 101" stroke="#f4d9a5" stroke-width="2" fill="none"/></g>`;
// A scrubbing brush seen from the side: wooden back, handle and a row of bristles (not a bun from above).
objectPictures.brush = () =>
  `<path d="M24 70V94M32 70V96M40 70V96M48 70V96M56 70V96M64 70V96M72 70V96M80 70V94" stroke="#c9a24f" stroke-width="5"/>${shapeRect(16, 52, 72, 20, '#b98b5f', 9)}<path d="M84 58Q100 50 112 44" stroke="#8f6845" stroke-width="10" fill="none"/><circle cx="108" cy="46" r="2.5" fill="#fff8ec" stroke="none"/><path d="M24 58H78" stroke="#d6ac7e" stroke-width="3" fill="none"/>`;
objectPictures.comb = () =>
  `<g transform="rotate(-20 60 60)">${shapeRect(12, 34, 97, 19, '#d58d78', 7)}<path d="M20 52V85M30 52V85M40 52V85M50 52V85M60 52V85M70 52V85M80 52V85M90 52V85M100 52V85" stroke="#b16f61" stroke-width="6"/><path d="M22 40H98" stroke="#edb19a" stroke-width="3" fill="none"/></g>`;
objectPictures.toothbrush = () =>
  `<g transform="rotate(28 60 60)"><path d="M52 42L50 105Q50 115 59 115Q68 115 68 105L65 42Z" fill="#8eb7bf"/>${shapeRect(49, 18, 18, 36, '#9bc4c9', 5)}<path d="M49 21H35M49 28H35M49 35H35M49 42H35" stroke="#f8faf4" stroke-width="6"/><path d="M49 21H35M49 28H35M49 35H35M49 42H35" stroke="#b8c8c7" stroke-width="1"/><path d="M57 65V99" stroke="#cde3e2" stroke-width="3"/></g>`;
objectPictures.toothpaste = () =>
  `<g transform="rotate(15 60 60)"><path d="M38 17H84L78 96H44Z" fill="#e7f0ea"/>${shapeRect(37, 10, 48, 12, '#93b8ac', 2)}${shapeRect(45, 94, 32, 17, '#7d9c94', 3)}<path d="M42 45H82L80 72H44Z" fill="#a9c9ca" stroke="none"/><path d="M49 46Q58 60 74 48" stroke="#f8fdf7" stroke-width="3" fill="none"/></g>`;
objectPictures.pencil = () =>
  `<g transform="rotate(33 60 60)"><path d="M48 22H72V89L60 115L48 89Z" fill="#e8c66d"/><path d="M48 89H72L60 115Z" fill="#dec3a0"/><path d="M55 104L60 115L65 104Z" fill="#53605d"/>${shapeRect(48, 8, 24, 17, '#d79791', 3)}<path d="M48 25H72M56 27V86M65 27V86" stroke="#b49a58" stroke-width="2"/></g>`;
objectPictures.bucket = () =>
  `<path d="M23 44H99L87 106H35Z" fill="#99b5c2"/><ellipse cx="61" cy="44" rx="38" ry="11" fill="#d8e4e5"/><ellipse cx="61" cy="45" rx="29" ry="6" fill="#9fb9be" stroke-width="1"/><path d="M24 46Q24 3 61 8Q102 6 99 47" fill="none" stroke="#a5b9ba" stroke-width="5"/><path d="M39 62L44 92" stroke="#d3e1e4" stroke-width="4"/>`;
objectPictures.scissors = () =>
  `<g transform="rotate(-15 60 60)"><path d="M51 70L28 12Q20 12 24 25L42 81Z" fill="#c7d3d6"/><path d="M68 70L91 12Q100 12 95 25L77 81Z" fill="#c7d3d6"/><path d="M35 82Q17 72 15 93Q14 113 34 111Q54 108 46 87Z" fill="#89b2aa"/><path d="M80 82Q101 72 105 93Q108 113 86 111Q66 108 74 87Z" fill="#89b2aa"/><ellipse cx="31" cy="95" rx="8" ry="9" fill="#fffdf7"/><ellipse cx="89" cy="95" rx="8" ry="9" fill="#fffdf7"/>${shapeCircle(60, 68, 7, '#9daeb0')}</g>`;
objectPictures.flashlight = () =>
  `<g transform="rotate(30 60 60)"><path d="M42 36H78L73 104Q71 113 60 113Q49 113 47 104Z" fill="#7c9caa"/><path d="M37 12H83V37H37Z" fill="#a8bdc5"/><ellipse cx="60" cy="12" rx="23" ry="7" fill="#e8e2b3"/>${shapeRect(54, 48, 12, 18, '#4e6975', 4)}<path d="M51 72L53 99" stroke="#b7d0d7" stroke-width="3"/></g>`;
objectPictures.paper = () =>
  `<path d="M27 9H80L98 29V111H27Z" fill="#fffef9"/><path d="M80 9V29H98" fill="#dbe5e0"/><path d="M37 97H86" stroke="#e0e7df" stroke-width="2"/>`;
objectPictures.drawing = () =>
  objectPictures.paper() +
  `<path d="M42 85Q57 63 77 85M59 85V58M59 72L48 66M59 69L72 62" stroke="#7b9d78" fill="none" stroke-width="3"/>${shapeCircle(59, 51, 12, '#e7c66e')}${shapeCircle(80, 41, 7, '#8eb4c9')}`;
objectPictures.tornpaper = () =>
  `<path d="M21 10H57L49 31L60 48L47 67L56 85L47 110H21Z" fill="#fffef9"/><path d="M70 10H99V110H60L69 86L61 67L74 47L62 30Z" fill="#fffef9"/>`;
objectPictures.book = () =>
  `<path d="M22 23L87 12L102 97L35 110Z" fill="#8bb1a7"/><path d="M29 24L87 15L99 92L37 103Z" fill="#f2ebd6"/><path d="M20 17L83 7L97 87L33 99Z" fill="#8bb1a7"/><path d="M30 15L44 97" stroke="#638e82" stroke-width="5"/><path d="M45 38L77 33M48 49L81 44" stroke="#bfd7c9" stroke-width="3"/>`;
objectPictures.cloth = () =>
  `<path d="M20 44L77 20L106 77L48 106Z" fill="#a5c4cb"/><path d="M20 44L49 49L65 34L85 59L106 77L48 106L36 86Z" fill="#bdd6d7"/><path d="M27 51L49 96M48 47L91 78M43 91L53 101" stroke="#87aeb6" stroke-width="2" fill="none"/>`;
objectPictures.hat = () =>
  `<ellipse cx="60" cy="83" rx="51" ry="18" fill="#dfbf74"/><path d="M28 79L35 33Q60 12 85 33L92 79Q60 96 28 79Z" fill="#edce84"/><path d="M31 66Q61 80 89 66L91 78Q61 94 29 79Z" fill="#95b4a0"/><path d="M42 37Q61 25 77 37" stroke="#f5dfaa" stroke-width="3" fill="none"/>`;
objectPictures.tshirt = () =>
  `<path d="M39 16L20 28L6 56L25 68L34 53V108H87V53L96 68L114 56L100 28L81 16Q61 36 39 16Z" fill="#91b5b9"/><path d="M39 16Q60 52 81 16M35 97H85M14 50L27 58M96 58L108 50" fill="none" stroke="#638f96" stroke-width="2"/>`;
objectPictures.scarf = () =>
  `<path d="M34 14Q49 4 60 16L86 70L71 85L56 60L55 110H30L36 47Q24 24 34 14Z" fill="#d9937d"/><path d="M33 77H55M33 91H55M64 61L80 48M71 74L87 62M34 110V116M43 110V116M51 110V116" stroke="#f1c4a8" stroke-width="3"/>`;
objectPictures.gloves = () =>
  `<path d="M16 68L8 50Q9 39 18 48L25 60V29Q30 17 35 31V47V18Q41 7 46 20V47V24Q52 14 56 27V54Q67 43 70 54L61 89H21Z" fill="#c5b0cc" transform="translate(0 9)"/><path d="M16 98H61V112H16Z" fill="#ab93b6"/><g transform="translate(55 -2) scale(.85)"><path d="M16 68L8 50Q9 39 18 48L25 60V29Q30 17 35 31V47V18Q41 7 46 20V47V24Q52 14 56 27V54Q67 43 70 54L61 89H21Z" fill="#c5b0cc"/><path d="M16 89H61V105H16Z" fill="#ab93b6"/></g>`;
objectPictures.dress = () =>
  `<path d="M41 12L28 24L35 51L14 108H108L85 51L92 24L79 12Q61 28 41 12Z" fill="#d99c9b"/><path d="M35 49H85M29 79Q61 93 94 79" stroke="#b97b83" stroke-width="3" fill="none"/>${shapeCircle(60, 41, 3, '#ead1bd')}`;
objectPictures.trousers = () =>
  `<path d="M30 12H91L99 111H66L60 53L53 111H21Z" fill="#8eabc2"/><path d="M31 22H89M60 24V52M34 28Q35 47 25 49M84 28Q82 47 94 49M24 101H53M67 101H97" stroke="#647f9b" stroke-width="2" fill="none"/>`;
objectPictures.pear = () =>
  `<path d="M57 24Q43 15 39 40Q36 55 22 71Q5 104 42 112Q65 119 89 107Q111 94 94 70Q77 49 76 35Q75 18 57 24Z" fill="#b8c37b"/><path d="M61 26L65 9M67 22Q82 3 94 17Q85 31 67 22" fill="#7ea06b"/><path d="M34 72Q22 94 43 103" fill="none" stroke="#d4dca1" stroke-width="4"/>`;
objectPictures.orange = () =>
  `${shapeCircle(60, 68, 43, '#e7ad67')}<path d="M60 25L65 12Q89 5 92 24Q77 37 65 21" fill="#88a273"/><path d="M29 58Q29 43 44 37" stroke="#f4cf91" stroke-width="4" fill="none"/>${[
    [42, 66],
    [69, 84],
    [83, 57],
    [46, 91]
  ]
    .map(([x, y]) => shapeCircle(x, y, 1.5, '#d79855'))
    .join('')}`;
objectPictures.strawberry = () =>
  `<path d="M21 41Q31 20 59 35Q90 19 103 43Q110 64 62 115Q16 73 21 41Z" fill="#d98c80"/><path d="M60 42L35 21L51 24L62 9L72 26L95 22L77 44Z" fill="#8da375"/>${[
    [40, 51],
    [60, 58],
    [84, 51],
    [43, 76],
    [72, 80],
    [60, 97]
  ]
    .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="4" fill="#f4d7a2" stroke="none"/>`)
    .join('')}`;
objectPictures.grapes = () =>
  `<path d="M62 30L71 10M68 20Q42-2 30 20Q40 37 68 20" fill="#8ba375"/>${[
    [44, 40],
    [72, 40],
    [30, 63],
    [59, 64],
    [89, 63],
    [44, 86],
    [73, 87],
    [59, 106]
  ]
    .map(([x, y], i) => shapeCircle(x, y, 16, i % 2 ? '#b8a3c4' : '#a48ab2'))
    .join('')}`;
objectPictures.bread = () =>
  `<path d="M22 51Q8 24 33 15Q62 4 90 18Q114 29 99 52V111H22Z" fill="#c79c6c"/><path d="M31 49Q17 29 40 23Q62 16 82 25Q101 33 91 49V102H31Z" fill="#ead4a7" stroke="#d5b887"/>${[
    [47, 46],
    [75, 62],
    [45, 81],
    [72, 89]
  ]
    .map(([x, y]) => shapeCircle(x, y, 2, '#d0b68a'))
    .join('')}`;
objectPictures.cheese = () =>
  `<path d="M15 55L79 16L107 57V105H15Z" fill="#e8cd7d"/><path d="M15 55H107M79 16L79 55" fill="none" stroke="#d1ae60" stroke-width="2"/>${[
    [40, 77, 9],
    [80, 90, 7],
    [91, 67, 5]
  ]
    .map(([x, y, r]) => shapeCircle(x, y, r, '#d5b262'))
    .join('')}`;
objectPictures.cake = () =>
  `<path d="M20 54H101V106H20Z" fill="#e1c69b"/><path d="M20 71H101V82H20Z" fill="#d6918d" stroke="none"/><path d="M20 54Q29 43 40 51Q49 39 60 50Q74 40 83 51Q93 43 101 54V65Q90 76 80 64Q67 76 57 64Q45 75 34 63Q23 74 20 65Z" fill="#f9eedc"/><path d="M60 48V21" stroke="#a7b8be" stroke-width="7"/><path d="M60 7Q47 24 60 27Q73 24 60 7Z" fill="#e0ae64"/>`;
objectPictures.cherry = () =>
  `<path d="M37 68Q39 30 65 13Q80 39 85 75" stroke="#809966" stroke-width="4" fill="none"/><path d="M65 16Q90-2 101 15Q91 31 65 16" fill="#9fb17e"/>${shapeCircle(34, 85, 24, '#cb8587')}${shapeCircle(85, 89, 23, '#d49494')}<path d="M24 76L29 72M76 81L81 77" stroke="#efbdba" stroke-width="4"/>`;
objectPictures.potato = () =>
  `<path d="M24 47Q34 15 68 21Q109 23 111 61Q113 94 78 108Q32 124 14 90Q4 67 24 47Z" fill="#c4aa82"/>${[
    [42, 45],
    [82, 50],
    [38, 80],
    [78, 88],
    [61, 64]
  ]
    .map(([x, y]) => `<path d="M${x - 3} ${y}q3-4 6 0" fill="none" stroke="#a38a64" stroke-width="2"/>`)
    .join('')}`;
objectPictures.train = () =>
  `<path d="M11 52H65V94H11Z" fill="#99b5bd"/><path d="M63 31H105V94H63Z" fill="#d7a477"/>${shapeRect(70, 38, 26, 27, '#d9ece6', 2)}${shapeRect(20, 33, 16, 20, '#7d9ba4', 2)}${shapeRect(62, 23, 46, 9, '#8a9f92', 3)}${shapeCircle(29, 98, 13, '#647a80')}${shapeCircle(78, 98, 13, '#647a80')}<path d="M13 81H104" stroke="#e5cf93" stroke-width="6"/>`;
objectPictures.rocket = () =>
  `<path d="M47 86L36 108L60 100L86 108L73 86" fill="#dfae69"/><path d="M36 66L14 94V109L43 91M84 66L106 94V109L77 91" fill="#cc9290"/><path d="M39 85V48Q40 17 60 7Q80 17 81 48V85Z" fill="#e3e6de"/>${shapeCircle(60, 47, 15, '#9dbec9')}<circle cx="60" cy="47" r="9" fill="#cce2e4" stroke-width="1"/><path d="M39 79H81" stroke="#a3b8b6" stroke-width="6"/>`;
objectPictures.drum = () =>
  `<path d="M19 41H102V97Q61 116 19 97Z" fill="#bf9691"/><ellipse cx="60" cy="41" rx="42" ry="16" fill="#f3e6c9"/><path d="M20 51L37 96L60 56L83 96L101 52" stroke="#e8cf97" stroke-width="4" fill="none"/><path d="M17 95Q61 113 104 95" stroke="#8c8b7b" stroke-width="6" fill="none"/><path d="M15 10L89 50M105 10L34 51" stroke="#b6926c" stroke-width="5"/>`;
objectPictures.puzzle = () =>
  `<path d="M16 20H50Q42 40 60 40Q77 40 70 20H104V53Q84 46 84 63Q84 79 104 73V108H70Q78 87 61 87Q43 87 50 108H16V74Q35 82 35 65Q35 47 16 54Z" fill="#9bb6a1"/><path d="M16 65H35M61 20V40M84 64H103M61 87V107" stroke="#789a84" stroke-width="2"/>`;
objectPictures.teddy = () =>
  `${shapeCircle(30, 28, 14, '#c5a07b')}${shapeCircle(89, 28, 14, '#c5a07b')}<ellipse cx="60" cy="83" rx="30" ry="32" fill="#d7b28b"/><ellipse cx="60" cy="87" rx="18" ry="22" fill="#ead4b3"/>${shapeCircle(60, 45, 29, '#d7b28b')}<ellipse cx="60" cy="53" rx="17" ry="12" fill="#ead4b3"/>${shapeCircle(50, 42, 2.5, '#61534a')}${shapeCircle(71, 42, 2.5, '#61534a')}<path d="M55 50H65L60 56Z" fill="#75604e"/><path d="M53 60Q60 67 68 59" stroke="#75604e" stroke-width="2" fill="none"/><ellipse cx="26" cy="79" rx="13" ry="22" fill="#d7b28b" transform="rotate(25 26 79)"/><ellipse cx="95" cy="79" rx="13" ry="22" fill="#d7b28b" transform="rotate(-25 95 79)"/><ellipse cx="37" cy="107" rx="18" ry="11" fill="#c5a07b"/><ellipse cx="83" cy="107" rx="18" ry="11" fill="#c5a07b"/>`;
objectPictures.doll = () =>
  `<path d="M31 37Q23 5 61 5Q99 5 90 43Z" fill="#9a765a"/>${shapeCircle(60, 34, 23, '#e2b994')}<path d="M44 58L30 100H91L76 58Z" fill="#b4a8c3"/><path d="M44 61L22 82M76 61L100 82M45 101V115M75 101V115" stroke="#e2b994" stroke-width="10"/>${shapeCircle(52, 31, 2, '#5b4e45')}${shapeCircle(69, 31, 2, '#5b4e45')}<path d="M53 43Q60 48 68 42" stroke="#9c6c5c" stroke-width="2" fill="none"/>`;
objectPictures.fish = () =>
  `<path d="M29 61L9 39V84Z" fill="#d99f73"/><path d="M25 62Q62 12 109 62Q62 111 25 62Z" fill="#e6b680"/><path d="M55 38L47 18L73 30M55 85L50 103L77 92" fill="#cf956c"/>${shapeCircle(88, 55, 4, '#46534b')}<path d="M77 44Q68 62 77 80M98 67L106 65" fill="none" stroke="#a87f60" stroke-width="2"/>`;
objectPictures.duck = () =>
  `<path d="M17 66Q21 104 64 105Q102 103 103 75L87 62L68 72L43 65Z" fill="#e5c879"/>${shapeCircle(83, 42, 23, '#e5c879')}<path d="M99 42L118 51L98 56Z" fill="#daab74"/>${shapeCircle(89, 36, 3, '#46534b')}<path d="M24 71L9 56L14 82M41 76Q64 101 79 76" fill="#d5b96c"/>`;
objectPictures.star = () =>
  `<path d="M60 8L75 40L110 45L84 70L90 107L60 90L29 107L35 70L9 45L45 40Z" fill="#e6ca7d"/><path d="M60 21L69 43L49 49" stroke="#f4e1a5" stroke-width="4" fill="none"/>`;
objectPictures.leaf = () =>
  `<path d="M25 99Q-1 19 104 15Q111 95 25 99Z" fill="#9fb783"/><path d="M15 113L85 34M35 85L31 60M50 68L50 42M63 55L87 56M48 73L73 78" stroke="#748f63" stroke-width="3" fill="none"/>`;
objectPictures.dish = () => objectPictures.plate();
objectPictures.mouse = () =>
  `${shapeCircle(33, 27, 21, '#b5b4ab')}${shapeCircle(84, 27, 21, '#b5b4ab')}${shapeCircle(33, 27, 13, '#d7b8b0')}${shapeCircle(84, 27, 13, '#d7b8b0')}<path d="M26 60Q60 22 97 60L65 110L56 110Z" fill="#c6c4b7"/>${shapeCircle(45, 66, 3, '#46534b')}${shapeCircle(78, 66, 3, '#46534b')}${shapeCircle(61, 103, 5, '#b88784')}<path d="M39 89L10 78M39 94L6 95M84 90L112 79M81 96L117 97" fill="none" stroke="#8b9186" stroke-width="2"/>`;
objectPictures.fox = () =>
  `<path d="M18 58L12 7L47 34L73 34L109 7L100 59L61 112Z" fill="#ce976b"/><path d="M18 58L61 85L100 59L61 112Z" fill="#f0e1c8"/><path d="M22 39L20 22L34 37M87 37L101 23L97 41" fill="#b47d5a"/>${shapeCircle(41, 60, 3, '#46534b')}${shapeCircle(81, 60, 3, '#46534b')}<path d="M54 90L68 90L61 100Z" fill="#635446"/>`;
objectPictures.elephant = () =>
  `<ellipse cx="55" cy="69" rx="43" ry="31" fill="#a9b8bc"/>${shapeRect(23, 79, 18, 34, '#a9b8bc')}${shapeRect(66, 80, 18, 33, '#a9b8bc')}<circle cx="84" cy="46" r="28" fill="#a9b8bc"/><path d="M98 52V91Q98 107 111 101" stroke="#a9b8bc" stroke-width="15" fill="none"/><ellipse cx="69" cy="49" rx="21" ry="25" fill="#bdc9c9"/>${shapeCircle(95, 40, 3, '#46534b')}<path d="M14 62L6 44" stroke="#899ca3" stroke-width="4"/>`;
objectPictures.dinosaur = () =>
  `<path d="M20 73L6 93L38 85L40 109H56L60 83H78L81 109H97L95 65Q111 52 106 24Q102 7 86 14Q75 20 78 42L59 56Q28 48 20 73Z" fill="#a6bb8b"/><path d="M24 68L29 48L41 57L49 39L61 53L72 34L81 43" fill="#d7bc79"/>${shapeCircle(96, 27, 3, '#46534b')}<path d="M91 40H105" stroke="#739466" stroke-width="2"/>`;
objectPictures.butterfly = () =>
  `<path d="M54 54Q23 0 6 27Q-2 54 35 65Q4 69 18 99Q34 120 56 75M66 54Q97 0 114 27Q122 54 85 65Q116 69 102 99Q86 120 64 75" fill="#c6abc1"/><path d="M58 45L53 20M64 45L72 19" stroke="#737b65" stroke-width="3"/><ellipse cx="61" cy="68" rx="7" ry="35" fill="#8d9c7b"/>${shapeCircle(27, 41, 10, '#e9cd8d')}${shapeCircle(94, 41, 10, '#e9cd8d')}<ellipse cx="32" cy="87" rx="8" ry="10" fill="#dcae95"/><ellipse cx="89" cy="87" rx="8" ry="10" fill="#dcae95"/>`;
objectPictures.turtle = () =>
  `<ellipse cx="63" cy="69" rx="39" ry="29" fill="#91ae8a"/>${shapeCircle(15, 64, 14, '#b7c49b')}<path d="M33 84L25 107H40L49 91M78 91L88 106H104L94 82M102 64L116 75L101 78" fill="#b7c49b"/>${shapeCircle(10, 60, 2, '#46534b')}<path d="M47 49L72 43L88 59L78 81H50L36 65ZM50 81L45 95M36 65L26 64M88 59L101 56M72 43L74 36" fill="none" stroke="#648b6c" stroke-width="2"/>`;
objectPictures.button = () =>
  `${shapeCircle(60, 60, 43, '#a5b9c8')}<circle cx="60" cy="60" r="33" fill="#b8cbd4" stroke="#7e9ba9" stroke-width="2"/>${[
    [49, 49],
    [72, 49],
    [49, 72],
    [72, 72]
  ]
    .map(([x, y]) => shapeCircle(x, y, 6, '#6b8798'))
    .join('')}`;
const detailedPictureFallback = pictureIcon;
pictureIcon = function (id, variant = 0) {
  if (!objectPictures[id]) return detailedPictureFallback(id, variant);
  let b = objectPictures[id](variant);
  if (variant === 3) b = b.replace(/fill="(?!none)[^"]*"/g, 'fill="#fffdf7"');
  if (variant === 4) b = b.replace(/fill="(?!none)[^"]*"/g, 'fill="#46534b"');
  return `<svg viewBox="0 0 120 120" data-picture="${id}" aria-hidden="true"><g stroke="#46534b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`;
};
const wordPictureBank = {
  kitchen: ['cup', 'spoon', 'bowl', 'fork', 'plate', 'bottle', 'pan', 'pot', 'kettle'],
  clothing: ['shoe', 'coat', 'hat', 'sock', 'tshirt', 'scarf', 'gloves', 'dress', 'trousers'],
  food: ['apple', 'carrot', 'banana', 'pear', 'orange', 'strawberry', 'grapes', 'bread', 'cheese'],
  toys: ['ball', 'car', 'blocks', 'train', 'teddy', 'rocket', 'drum', 'puzzle', 'doll'],
  helpers: [
    'brush',
    'wateringcan',
    'cloth',
    'paintbrush',
    'comb',
    'toothbrush',
    'scissors',
    'pencil',
    'bucket'
  ],
  nature: ['sun', 'moon', 'tree', 'flower', 'leaf', 'star', 'rock', 'rain', 'snow'],
  animals: [
    'cat',
    'dog',
    'rabbit',
    'bird',
    'fish',
    'duck',
    'mouse',
    'fox',
    'elephant',
    'dinosaur',
    'butterfly',
    'turtle',
    'bee',
    'goat'
  ]
};
objectPictures.wateringcan = () =>
  `<path d="M37 54Q59 42 88 54L91 98Q69 111 37 99Z" fill="#88ada0"/><path d="M43 55Q32 16 65 15Q100 13 89 55" stroke="#7b9a8a" stroke-width="7" fill="none"/><path d="M38 72L15 41L7 49L34 93" fill="#88ada0"/><ellipse cx="11" cy="43" rx="11" ry="7" fill="#bdcfc0" transform="rotate(-35 11 43)"/><path d="M7 40L8 42M11 37L12 39M14 35L15 37" stroke="#6e8d7a" stroke-width="1.5"/><ellipse cx="65" cy="53" rx="26" ry="8" fill="#b8cebe"/><ellipse cx="65" cy="53" rx="15" ry="4" fill="#819f90" stroke-width="1"/><path d="M45 67V92" stroke="#c2d8c9" stroke-width="4"/>`;
const basicVisualArt = baseArt;
baseArt = function (o = {}) {
  if (o.shape === undefined || o.shape < 4) return basicVisualArt(o);
  const fill = colors[o.color ?? 0];
  let b = '';
  if (o.shape === 4)
    b = `<path d="M61 37Q33 17 19 44Q3 81 39 105Q53 114 61 105Q80 117 98 91Q120 51 96 34Q80 23 61 37Z" fill="${fill}"/><path d="M60 36L66 14M67 27Q81 9 94 20Q86 36 67 27" fill="#9aac79" stroke="#5c7954" stroke-width="3"/>`;
  if (o.shape === 5)
    b = `<path d="M54 53Q17 1 7 31Q0 58 37 66Q10 68 19 98Q37 117 55 78M66 53Q103 1 113 31Q120 58 83 66Q110 68 101 98Q83 117 65 78" fill="${fill}"/><ellipse cx="60" cy="69" rx="7" ry="30" fill="#6f8661"/><path d="M57 43L49 22M63 43L72 22" fill="none" stroke="#5c7954" stroke-width="3"/>`;
  if (o.shape === 6)
    b = `<path d="M60 10L75 41L109 46L84 70L90 106L60 90L29 106L35 70L10 46L44 41Z" fill="${fill}"/>`;
  if (o.shape === 7)
    b = `<path d="M24 30H81V92Q52 107 24 92Z" fill="${fill}"/><path d="M81 45Q115 35 108 65Q103 79 81 77" stroke="${fill}" stroke-width="10" fill="none"/><ellipse cx="52" cy="30" rx="29" ry="9" fill="#e7ecd9"/><ellipse cx="52" cy="31" rx="20" ry="4" fill="#a8bba0" stroke="none"/>`;
  let body = `<g transform="translate(60 60) scale(${o.size === 0 ? 0.65 : 1}) rotate(${(o.dir || 0) * 90}) translate(-60 -60)" stroke="#4c6653" stroke-width="2.4" stroke-linejoin="round">${b}</g>`;
  if (o.second !== undefined && o.second !== null)
    return `<svg viewBox="0 0 240 120" aria-hidden="true"><svg width="120" viewBox="0 0 120 120">${body}</svg><svg x="120" width="120" viewBox="0 0 120 120">${svgBody(art({ ...o, shape: o.second, second: null }))}</svg></svg>`;
  return `<svg viewBox="0 0 120 120" aria-hidden="true">${body}</svg>`;
};
