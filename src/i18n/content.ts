export type Lang = 'pl' | 'en';

export interface ChapterItem {
  id: string;
  num: string;
  tcLabel: string;
  frameStart: number; // 1-indexed inclusive
  frameEnd: number;   // 1-indexed inclusive
  realTcStartSec: number;
  realTcEndSec: number;
  title: Record<Lang, string>;
  body: Record<Lang, string>;
  techNote: Record<Lang, string>;
  stillFallback: string;
}

export const LINKS = {
  email: 'jakubsieradzki04@gmail.com',
  instagram: 'https://www.instagram.com/cinereels.ai/',
  instagramHandle: '@cinereels.ai',
  higgsfieldProfile: 'https://higgsfield.ai/@bauhauslion2679',
  higgsfieldHandle: '@bauhauslion2679',
  openProject:
    'https://higgsfield.ai/@bauhauslion2679/projects/close-quarters-action-pilot-combat-56-krav-maga-systema',
  zephyrContest: 'https://higgsfield.ai/contests/wcc-special-zephyr',
  arenaZeroContest: 'https://higgsfield.ai/contests/arena-zero',
  higgsfieldGrants: 'https://higgsfield.ai/grants',
  higgsfieldTalent: 'https://higgsfield.ai/talents-intro',
};

export const SCROLL_CHAPTERS: ChapterItem[] = [
  {
    id: 'ch-01',
    num: '01',
    tcLabel: '00:00',
    frameStart: 1,
    frameEnd: 36,
    realTcStartSec: 0,
    realTcEndSec: 39,
    title: {
      pl: 'Korytarz',
      en: 'The Corridor',
    },
    body: {
      pl: 'Zasadzka trzech ludzi w wąskim przejściu. Zero filmowych salt i latania na linkach — krótki ześlizg z linii ciosu, kontrola łokcia i docisk do ściany.',
      en: 'Three men block a narrow residential hallway. Zero movie flips or wire-fu: a tight slip off the punch line, elbow control, and driving weight straight into the wall.',
    },
    techNote: {
      pl: 'COMBAT 56 · BLISKI DYSTANS · 1280×720 / 24 FPS',
      en: 'COMBAT 56 · CLOSE RANGE · 1280×720 / 24 FPS',
    },
    stillFallback: './media/stills/editorial_corridor.webp',
  },
  {
    id: 'ch-02',
    num: '02',
    tcLabel: '00:40',
    frameStart: 37,
    frameEnd: 72,
    realTcStartSec: 40,
    realTcEndSec: 144,
    title: {
      pl: 'Klatka schodowa',
      en: 'The Stairwell',
    },
    body: {
      pl: 'Kontakt kilku osób naraz między metalowymi poręczami. Igor wykorzystuje niski środek ciężkości, schody i pęd napastników. Najcięższy test fizyki dla modeli wideo AI.',
      en: 'Multi-person physical contact between steel railings. Igor uses his low center of gravity, steps, and the attackers’ own momentum. The hardest physics stress test in AI video.',
    },
    techNote: {
      pl: 'KRAV MAGA · PRACA W TŁOKU · TEST ZASŁANIANIA KOŃCZYN',
      en: 'KRAV MAGA · CROWDED STAIRS · LIMB OCCLUSION TEST',
    },
    stillFallback: './media/stills/editorial_stairwell.webp',
  },
  {
    id: 'ch-03',
    num: '03',
    tcLabel: '02:25',
    frameStart: 73,
    frameEnd: 108,
    realTcStartSec: 145,
    realTcEndSec: 254,
    title: {
      pl: 'Światło dzienne i białe BMW',
      en: 'Daylight & White BMW',
    },
    body: {
      pl: 'Wyjście z półmroku klatki prosto w ostre słońce na parkingu. Te same twarze, te same ubrania, ten sam tatuaż i walka z wykorzystaniem drzwi oraz maski białego BMW serii 5.',
      en: 'Stepping out of a dim stairwell straight into harsh parking-lot sun. Same faces, same wardrobe, same forearm tattoo, using the doors and hood of a white BMW 5 Series in the brawl.',
    },
    techNote: {
      pl: 'SYSTEMA · CIĄGŁOŚĆ POSTACI · WNĘTRZE → PEŁNE SŁOŃCE',
      en: 'SYSTEMA · CHARACTER LOCK · INDOOR → HARSH DAYLIGHT',
    },
    stillFallback: './media/stills/editorial_daylight.webp',
  },
  {
    id: 'ch-04',
    num: '04',
    tcLabel: '04:15',
    frameStart: 109,
    frameEnd: 144,
    realTcStartSec: 255,
    realTcEndSec: 276,
    title: {
      pl: 'Charakter i puenta',
      en: 'Character & Payoff',
    },
    body: {
      pl: 'Po ostatnim przechwycie napięcie schodzi jednym zdaniem: „Za to porysowanie mi beemki stawiasz energetyka”. Surowa akcja działa tylko wtedy, gdy niesie ją relacja bohaterów.',
      en: 'After the final wrist trap, tension breaks with one dry line: “You owe me an energy drink for scratching my Beemer.” Raw action only lands when you care about the duo.',
    },
    techNote: {
      pl: '263 KREDYTY · 56 GENERACJI · PEŁNE FILMY',
      en: '263 CREDITS · 56 GENERATIONS · FULL CUTS',
    },
    stillFallback: './media/stills/cs_06.webp',
  },
];

export interface ContactSheetFrame {
  id: string;
  src: string;
  tc: string;
  projectTag: Record<Lang, string>;
  title: Record<Lang, string>;
  directorNote: Record<Lang, string>;
}

export const CONTACT_SHEET_FRAMES: ContactSheetFrame[] = [
  {
    id: 'cs-01',
    src: './media/stills/cs_01.webp',
    tc: '00:20',
    projectTag: { pl: 'PILOT · AKT I', en: 'PILOT · ACT I' },
    title: { pl: 'Blokada w korytarzu (2 na 3)', en: 'Corridor Standoff (2 vs 3)' },
    directorNote: {
      pl: 'Ustawienie osi kamery przed pierwszym ciosem — widz od razu czuje, że nie ma gdzie odejść na boki.',
      en: 'Locking the 180-degree corridor axis before first contact so the viewer feels zero lateral escape room.',
    },
  },
  {
    id: 'cs-02',
    src: './media/stills/cs_02.webp',
    tc: '01:00',
    projectTag: { pl: 'PILOT · AKT I', en: 'PILOT · ACT I' },
    title: { pl: 'Klatka schodowa i niski środek ciężkości', en: 'Stairwell Low-Center Grapple' },
    directorNote: {
      pl: 'Igor schodzi pod linię ramion dwóch wyższych napastników i pracuje o stalową barierkę zamiast wymieniać ciosy w miejscu.',
      en: 'Igor drops underneath two taller attackers and uses the steel railing instead of trading static punches.',
    },
  },
  {
    id: 'cs-03',
    src: './media/stills/cs_03.webp',
    tc: '02:00',
    projectTag: { pl: 'PILOT · AKT I', en: 'PILOT · ACT I' },
    title: { pl: 'Druga fala w świetle korytarza', en: 'Second Hallway Wave' },
    directorNote: {
      pl: 'Przechwyt przedramienia w ruchu. Najtrudniejszy moment dla AI: skrzyżowane ręce dwóch postaci bez gubienia dłoni.',
      en: 'Forearm intercept on the move. Tough spot for video AI: crossed limbs of two fighters without losing hand geometry.',
    },
  },
  {
    id: 'cs-04',
    src: './media/stills/cs_04.webp',
    tc: '03:20',
    projectTag: { pl: 'PILOT · AKT II', en: 'PILOT · ACT II' },
    title: { pl: 'Drzwi białego BMW jako broń', en: 'White BMW Door Slam' },
    directorNote: {
      pl: 'Czysta Krav Maga na parkingu — wykorzystanie otwartych drzwi F10 do odcięcia dystansu przed drugim przeciwnikiem.',
      en: 'Pure parking-lot Krav Maga: slamming the F10 car door to break rhythm and isolate one attacker from the second.',
    },
  },
  {
    id: 'cs-05',
    src: './media/stills/cs_05.webp',
    tc: '03:40',
    projectTag: { pl: 'PILOT · AKT II', en: 'PILOT · ACT II' },
    title: { pl: 'Spokój przed ostatnim wejściem', en: 'Calm Before the Final Counter' },
    directorNote: {
      pl: 'Dialog w trakcie walki („Przy następnym ataku walka będzie skończona”). Oddech i rozluźnienie barków z Systemy.',
      en: 'Mid-fight dialogue (“On your next attack, this fight is over”). Relaxed shoulders and breathing straight out of Systema.',
    },
  },
  {
    id: 'cs-06',
    src: './media/stills/cs_06.webp',
    tc: '04:20',
    projectTag: { pl: 'PILOT · FINAŁ', en: 'PILOT · FINALE' },
    title: { pl: 'Puenta przy porysowanej beemce', en: 'Payoff by the Scratched BMW' },
    directorNote: {
      pl: 'Utrzymana spójność twarzy i kostiumów po 4 minutach i 20 sekundach ciągłej historii w dwóch różnych światłach.',
      en: 'Consistent faces and wardrobe held across 4 minutes 20 seconds of continuous story in two lighting setups.',
    },
  },
  {
    id: 'cs-07',
    src: './media/stills/cs_07.webp',
    tc: '00:19',
    projectTag: { pl: 'ZEPHYR · WCC SPECIAL', en: 'ZEPHYR · WCC SPECIAL' },
    title: { pl: 'Zephyr: skrócenie dystansu w bunkrze', en: 'Zephyr: Bunker Close-Range Entry' },
    directorNote: {
      pl: 'Przeniesienie tej samej logiki walki wręcz do świata sci-fi konkursu WCC Special: Zephyr (budżet całego filmu: 24 kredyty).',
      en: 'Applying the exact same close-range combat mechanics inside the sci-fi world of WCC Special: Zephyr (total budget: 24 credits).',
    },
  },
  {
    id: 'cs-08',
    src: './media/stills/cs_08.webp',
    tc: '00:44',
    projectTag: { pl: 'ZEPHYR · WCC SPECIAL', en: 'ZEPHYR · WCC SPECIAL' },
    title: { pl: 'Plecy w plecy (@zephyr & @kai)', en: 'Back-to-Back (@zephyr & @kai)' },
    directorNote: {
      pl: 'Oddech po starciu w stalowym korytarzu — oficjalne elementy postaci Higgsfield utrzymane w spójnym kadrze 16:9.',
      en: 'Catching breath after clearing armored raiders: official Higgsfield character Elements locked in 16:9.',
    },
  },
];

export interface ModelPipeline {
  id: string;
  name: string;
  badge: Record<Lang, string>;
  baseCrPerSec: number | null;
  hybridEffective55?: number;
  note: Record<Lang, string>;
}

export const MODEL_PIPELINES: ModelPipeline[] = [
  {
    id: 'hybrid-cs4',
    name: 'Hybrid Pro (Draft 480p → Cinema Studio 4.0 1080p)',
    badge: { pl: 'REKOMENDOWANY PIPELINE', en: 'RECOMMENDED PIPELINE' },
    baseCrPerSec: null,
    hybridEffective55: 59.4,
    note: {
      pl: '2 duble blokingu ruchu w 480p (3 kr/s) + 3 finalne duble 1080p w Cinema Studio 4.0 (16 kr/s) + 10% na karty postaci.',
      en: '2 motion-blocking drafts at 480p (3 cr/s) + 3 master 1080p renders in Cinema Studio 4.0 (16 cr/s) + 10% character assets.',
    },
  },
  {
    id: 'cs4-1080',
    name: 'Cinema Studio 4.0 (1080p Native)',
    badge: { pl: '50 REFERENCJI · DO 30 S', en: '50 REFS · UP TO 30S' },
    baseCrPerSec: 16.0,
    note: {
      pl: 'Pełne środowisko reżyserskie Higgsfield w natywnym 1080p (16 kr/s bazowo). Najwyższa kontrola kamery i ciągłości sceny.',
      en: 'Full Higgsfield director workspace in native 1080p (16 cr/s base). Maximum camera control and multi-shot scene continuity.',
    },
  },
  {
    id: 'seedance26-1080',
    name: 'Seedance 2.6 (1080p + Audio)',
    badge: { pl: 'FLAGOWA FIZYKA RUCHU', en: 'FLAGSHIP MOTION' },
    baseCrPerSec: 18.0,
    note: {
      pl: 'Flagowy model z natywnym dźwiękiem do dynamicznych zwarć i szybkiej pracy nóg (18 kr/s bazowo w 1080p).',
      en: 'Flagship model with native sync audio built for fast footwork and high-impact exchanges (18 cr/s base at 1080p).',
    },
  },
  {
    id: 'seedance26-4k',
    name: 'Seedance 2.6 (4K Master)',
    badge: { pl: 'MASTER 4K', en: '4K MASTER' },
    baseCrPerSec: 32.0,
    note: {
      pl: 'Pełna rozdzielczość 4K pod dystrybucję premium (32 kr/s bazowo). Największe obciążenie kredytowe.',
      en: 'Full 4K theatrical/streaming master output (32 cr/s base). Highest credit ceiling.',
    },
  },
  {
    id: 'veo31-1080',
    name: 'Google Veo 3.1 Standard (1080p)',
    badge: { pl: 'ŚWIATŁO I DIALOG', en: 'LIGHTING & DIALOGUE' },
    baseCrPerSec: 10.0,
    note: {
      pl: 'Naturalne światło dzienne, fizyka otoczenia i sceny aktorskie między starciami (10 kr/s bazowo).',
      en: 'Natural daylight rendering, environmental physics, and dramatic dialogue beats between fights (10 cr/s base).',
    },
  },
  {
    id: 'kling45-1080',
    name: 'Kling 4.5 (1080p Multi-Shot)',
    badge: { pl: 'NAJNIŻSZY KOSZT 1080P', en: 'LOWEST 1080P COST' },
    baseCrPerSec: 7.75,
    note: {
      pl: 'Ekonomiczny model 1080p z obsługą długich ujęć do 45 s i trybem draft 480p za 2 kr/s (7,75 kr/s bazowo).',
      en: 'Cost-efficient 1080p engine supporting multi-shot sequences up to 45s and 2 cr/s 480p drafts (7.75 cr/s base).',
    },
  },
];

export const SCALE_TARGETS = [
  {
    id: 'pilot',
    seconds: 2100,
    label: { pl: 'Pilot (35 min)', en: 'Pilot Episode (35m)' },
    sub: { pl: '1 pełny odcinek · 2\u00A0100\u00A0s', en: '1 full episode · 2,100s' },
  },
  {
    id: 'season1',
    seconds: 18300,
    label: { pl: 'Sezon 1 (10 odc. · 5 h 05 m)', en: 'Season 1 (10 eps · 5h 05m)' },
    sub: { pl: 'Skala Cobra Kai S1 · 18\u00A0300\u00A0s', en: 'Cobra Kai S1 scale · 18,300s' },
  },
  {
    id: 'fullseries',
    seconds: 137040,
    label: { pl: 'Całe Cobra Kai (65 odc.)', en: 'Full Cobra Kai (65 eps)' },
    sub: { pl: '6 sezonów · 38 h 04 m · 137\u00A0040\u00A0s', en: '6 seasons · 38h 04m · 137,040s' },
  },
] as const;

export const RETAKE_MODES = [
  {
    id: 'theory',
    multiplier: 1.0,
    hybridRate: 16.0,
    label: { pl: '1× Teoria (zero dubli)', en: '1× Theoretical (zero retakes)' },
    desc: {
      pl: 'Każde wygenerowane ujęcie wchodzi od pierwszego strzału — w praktyce niemożliwe przy walce wręcz.',
      en: 'Every single clip lands perfectly on take one — unrealistic for multi-character fight scenes.',
    },
  },
  {
    id: 'realistic',
    multiplier: 5.5,
    hybridRate: 59.4,
    label: { pl: '5,5× Realna akcja (standard)', en: '5.5× Real Action (standard)' },
    desc: {
      pl: '5 dubli na 1 czyste ujęcie kontaktowe bez błędów dłoni i kończyn + 10% na karty postaci i poprawki.',
      en: '5 takes per clean physical-contact shot without limb glitches + 10% for character sheets and fixes.',
    },
  },
  {
    id: 'heavy',
    multiplier: 7.7,
    hybridRate: 83.6,
    label: { pl: '7,7× Ciężka kaskaderka', en: '7.7× Heavy Stunt Work' },
    desc: {
      pl: '7 dubli przy wieloosobowych zwarciach na schodach i przy autach + 10% zapasu na referencje.',
      en: '7 takes for crowded stairwell grapples and vehicle interactions + 10% asset overhead.',
    },
  },
] as const;

export const UI_COPY = {
  pageTitle: {
    pl: 'Jakub Sieradzki (@cinereels.ai) — Reżyser Akcji · AI Action Series Pitch',
    en: 'Jakub Sieradzki (@cinereels.ai) — Action Director · AI Action Series Pitch',
  },
  nav: {
    role: { pl: 'REŻYSER AKCJI', en: 'ACTION DIRECTOR' },
    pilot: { pl: 'Pilot', en: 'Showreel' },
    films: { pl: 'Filmy', en: 'Films' },
    systems: { pl: 'Systemy walki', en: 'Combat Systems' },
    budget: { pl: 'Budżet i skala', en: 'Scale & Budget' },
    stills: { pl: 'Stykówka', en: 'Contact Sheet' },
    cta: { pl: 'Kontakt', en: 'Contact' },
  },
  hero: {
    kicker: {
      pl: 'JAKUB SIERADZKI · NIEZALEŻNY REŻYSER Z POLSKI · BEZ STUDIA I AGENCJI',
      en: 'JAKUB SIERADZKI · INDEPENDENT FILMMAKER FROM POLAND · NO STUDIO OR AGENCY',
    },
    h1Line1: {
      pl: 'REALNA WALKA WRĘCZ.',
      en: 'REAL CLOSE-QUARTERS COMBAT.',
    },
    h1Line2: {
      pl: 'SERIAL AKCJI BUDOWANY NA HIGGSFIELD.',
      en: 'A SERIALIZED ACTION SHOW BUILT ON HIGGSFIELD.',
    },
    lead: {
      pl: 'Na zwykłym planie Starter (263 kredyty, 56 generacji w Cinema Studio) złożyłem 4,5-minutową, ciągłą scenę walki dwóch spójnych bohaterów. Teraz buduję pełny serial akcji w skali Cobra Kai oparty na systemach Combat 56, Krav Maga i Systema — bez filmowego latania na linkach.',
      en: 'On a basic Starter plan (263 credits, 56 generations in Cinema Studio), I cut a continuous 4.5-minute fight scene with two consistent leads. Now I am developing a Cobra Kai-scale action series grounded in Combat 56, Krav Maga, and Systema — zero Hollywood wire-fu.',
    },
    ctaWatchPilot: { pl: 'Obejrzyj pilot (04:36)', en: 'Watch Pilot (04:36)' },
    ctaOpenHiggsfield: { pl: 'Open Project (Higgsfield)', en: 'Open Project (Higgsfield)' },
    ctaWatchZephyr: { pl: 'Zephyr (01:03)', en: 'Zephyr Short (01:03)' },
    stat1Label: { pl: 'GŁÓWNA PRÓBKA PILOTA', en: 'PROOF-OF-CONCEPT PILOT' },
    stat1Val: '04:36',
    stat1Sub: { pl: '263 kr · 56 generacji · 2 akty', en: '263 cr · 56 generations · 2 acts' },
    stat2Label: { pl: 'WCC SPECIAL: ZEPHYR', en: 'WCC SPECIAL: ZEPHYR' },
    stat2Val: '01:03',
    stat2Sub: { pl: '24 kr · 6 ujęć · 1920×1080', en: '24 cr · 6 shots · 1920×1080' },
    stat3Label: { pl: 'CEL PRODUKCYJNY', en: 'PRODUCTION TARGET' },
    stat3Val: '35 MIN',
    stat3Sub: { pl: 'Pełny odcinek → Sezon 1 (10 odc.)', en: 'Full pilot → Season 1 (10 eps)' },
    scrollCue: {
      pl: 'PRZEWIŃ W DÓŁ — KONTROLUJESZ TAŚMĘ PILOTA (4 ROZDZIAŁY)',
      en: 'SCROLL DOWN — SCRUB THE PILOT REEL (4 CHAPTERS)',
    },
  },
  showreel: {
    hudTitle: { pl: 'TAŚMA ROBOCZA PILOTA · 144 KLATKI', en: 'PILOT WORKPRINT · 144 FRAMES' },
    playFullBtn: { pl: 'Odtwórz z dźwiękiem (04:36)', en: 'Play Full Scene with Audio (04:36)' },
    reducedMotionNote: {
      pl: 'Tryb ograniczonego ruchu aktywny — wybierz rozdział poniżej lub odtwórz pełne wideo.',
      en: 'Reduced-motion mode active — pick a chapter below or play the full film.',
    },
  },
  screening: {
    sectionNum: '02',
    kicker: { pl: 'SALA KINOWA · OBA FILMY OSOBNO', en: 'SCREENING ROOM · BOTH FILMS SEPARATE' },
    heading: {
      pl: 'DWA GOTOWE DOWODY RZEMIOSŁA.',
      en: 'TWO FINISHED PROOFS OF CRAFT.',
    },
    sub: {
      pl: 'Dwa różne światy pokazane osobno, bez sztucznego sklejania w jeden plik: uliczny pilot w polskich realiach (04:36) oraz zgłoszony film sci-fi w konkursie WCC Special: Zephyr (01:03).',
      en: 'Two distinct worlds presented cleanly on their own: a grounded Polish street-combat pilot (04:36) and an official sci-fi contest short for WCC Special: Zephyr (01:03).',
    },
    pilotTitle: 'Close-Quarters Action Pilot',
    pilotMeta: '04:36 · 1280×720 · 24\u00A0FPS · PL',
    pilotBadge: {
      pl: 'CINEMA STUDIO · 263 KREDYTY · 56 GENERACJI',
      en: 'CINEMA STUDIO · 263 CREDITS · 56 GENERATIONS',
    },
    pilotDesc: {
      pl: 'Ciągła, dwuaktowa scena akcji: zasadzka w korytarzu i na ciasnej klatce schodowej przechodzi przez wyjście ewakuacyjne w dzienną konfrontację przy białym BMW serii 5. Dwóch stałych bohaterów (spokojny technicznie brodacz + Igor wykorzystujący niski środek ciężkości, barierki i drzwi samochodu), polskie dialogi i suchy humor na finał.',
      en: 'Continuous two-act fight sequence: an apartment corridor and tight stairwell ambush spills out an emergency exit into a daylight showdown around a white BMW 5 Series. Two consistent leads (a calm, surgical bearded fighter + Igor weaponizing his low center of gravity, railings, and car doors), Polish dialogue, and dry humor at the end.',
    },
    pilotPrimaryCta: { pl: 'Tryb kinowy (04:36)', en: 'Cinema View (04:36)' },
    pilotSecondaryCta: { pl: 'Open Project na Higgsfield', en: 'Open Project on Higgsfield' },

    zephyrTitle: 'Zephyr: Close Quarters',
    zephyrMeta: '01:03 · 1920×1080 · 24\u00A0FPS · STEREO',
    zephyrBadge: {
      pl: 'WCC SPECIAL: ZEPHYR · ZGŁOSZONY · 24 KREDYTY',
      en: 'WCC SPECIAL: ZEPHYR · SUBMITTED · 24 CREDITS',
    },
    zephyrDesc: {
      pl: 'Film konkursowy zrealizowany z ostatnich 24 kredytów na koncie Starter (6 ujęć po 8 s na Seedance 2.0 Mini + autorski montaż i udźwiękowienie intro/outro z planszą @cinereels.ai). Oficjalne postacie @zephyr, @kai, @tank i @mob przeniesione w realia twardej walki w bliskim dystansie na betonowej klatce bunkra.',
      en: 'Contest short produced with the final 24 credits left on a Starter account (six 8-second shots on Seedance 2.0 Mini + custom 1080p sound & title edit signed @cinereels.ai). Official @zephyr, @kai, @tank, and @mob Elements directed with grounded close-range combat mechanics inside a bunker stairwell.',
    },
    zephyrPrimaryCta: { pl: 'Tryb kinowy (01:03)', en: 'Cinema View (01:03)' },
    zephyrSecondaryCta: { pl: 'Konkurs WCC Special: Zephyr', en: 'WCC Special: Zephyr Page' },

    inProdLabel: { pl: 'W PRODUKCJI / KOLEJNY KROK', en: 'IN PRODUCTION / NEXT MILESTONE' },
    inProdTitle: {
      pl: 'Arena Zero (Solo · zgłoszenia od 30.12 · format 5–15 min) + Pełny 35-minutowy odcinek pilotażowy',
      en: 'Arena Zero (Solo · submissions open Dec 30 · 5–15 min format) + Full 35-Minute Series Pilot',
    },
    inProdBtn: { pl: 'Zobacz Arena Zero', en: 'View Arena Zero' },
  },
  combat: {
    sectionNum: '03',
    kicker: { pl: 'SYSTEMY WALKI · STRESS-TEST DLA WIDEO AI', en: 'COMBAT SYSTEMS · AI VIDEO STRESS TEST' },
    heading: {
      pl: 'ZERO LATANIA NA LINKACH. NAJTRUDNIEJSZY TEST FIZYKI DLA AI.',
      en: 'ZERO WIRE-FU. THE TOUGHEST PHYSICS BENCHMARK FOR VIDEO AI.',
    },
    intro: {
      pl: 'Pięciosekundowy zwiastun z pojedynczą postacią stojącą w deszczu wygląda dziś dobrze na każdym modelu. Prawdziwe schody zaczynają się wtedy, gdy dwie albo trzy osoby wchodzą w fizyczne zwarcie w wąskim korytarzu, łapią za nadgarstki i przechodzą z ciemnej klatki na pełne słońce.',
      en: 'A five-second trailer of one character standing in the rain looks fine on almost any model today. Things break the moment two or three fighters clinch inside a tight hallway, trap wrists, hit stair railings, and walk from dim indoor tungsten into direct sunlight.',
    },
    systems: [
      {
        code: { pl: 'SYS.01 · POLSKA', en: 'SYS.01 · POLISH SPECIAL FORCES' },
        name: 'Combat 56',
        still: './media/stills/editorial_corridor.webp',
        tc: { pl: 'KADR Z PILOTA · 00:36', en: 'PILOT FRAME · 00:36' },
        desc: {
          pl: 'Polski wojskowy system walki w bliskim kontakcie stworzony przez mjr. Arkadiusza Kupsa dla 56. Kompanii Specjalnej. Żadnego punktowania i zbędnych ruchów pod publiczkę — natychmiastowe wejście w strefę zagrożenia, dźwignia w ruchu i wyłączenie napastnika w 2 sekundy.',
          en: 'Polish military close-quarters system created by Maj. Arkadiusz Kups for the 56th Special Company. Zero point-sparring or crowd-pleasing flourishes: immediate entry under pressure, joint locks on the move, and ending the threat in two seconds.',
        },
        aiTest: {
          pl: 'Stress-test AI: skrzyżowane przedramiona, chwyt za kark i docisk ciała do ściany bez przenikania kończyn.',
          en: 'AI Stress Test: crossed forearms, neck clinch, and wall compression without limb clipping or melted hands.',
        },
      },
      {
        code: { pl: 'SYS.02 · ULICA I OTOCZENIE', en: 'SYS.02 · STREET & ENVIRONMENT' },
        name: 'Krav Maga',
        still: './media/stills/editorial_stairwell.webp',
        tc: { pl: 'KADR Z PILOTA · 01:03', en: 'PILOT FRAME · 01:03' },
        desc: {
          pl: 'Obrona przeciwko realnym, niesymetrycznym atakom kilku osób naraz. Zamiast „czystej maty” pracuje wszystko wokół: metalowa barierka schodów, różnica wysokości stopni, otwarte drzwi samochodu na parkingu i obniżony środek ciężkości Igora.',
          en: 'Survival against asymmetric, multi-attacker street ambushes. There is no clean dojo mat here: steel stair railings, step elevation, open BMW doors, and Igor’s low center of gravity all become active weapons.',
        },
        aiTest: {
          pl: 'Stress-test AI: trzy postacie na różnej wysokości schodów + twarda interakcja z poręczami i drzwiami auta.',
          en: 'AI Stress Test: three bodies at staggered stair heights + rigid interaction with railings and car doors.',
        },
      },
      {
        code: { pl: 'SYS.03 · BIOMECHANIKA', en: 'SYS.03 · BIOMECHANICS & BREATH' },
        name: 'Systema',
        still: './media/stills/editorial_daylight.webp',
        tc: { pl: 'KADR Z PILOTA · 03:54', en: 'PILOT FRAME · 03:54' },
        desc: {
          pl: 'Praca oddechem, brak sztywności barków i wykorzystanie impetu przeciwnika przeciwko niemu. Daje w kadrze wyrazisty kontrast charakterów: główny bohater nie szarpie się w panice, tylko spokojnie przepuszcza atak i kończy wymianę jednym przechwytem.',
          en: 'Breath control, relaxed shoulders, and redirecting an attacker’s own momentum. On screen it creates sharp character contrast: the lead never flails in panic — he absorbs pressure calmly and finishes the exchange in one clean trap.',
        },
        aiTest: {
          pl: 'Stress-test AI: płynne przeniesienie ciężaru ciała i ta sama twarz oraz ubiór po wyjściu w ostre słońce.',
          en: 'AI Stress Test: smooth weight transfer plus full facial and wardrobe continuity under harsh daylight.',
        },
      },
    ],
  },
  calculator: {
    sectionNum: '04',
    kicker: { pl: 'MATEMATYKA PRODUKCJI · SKALA COBRA KAI', en: 'PRODUCTION MATH · COBRA KAI BENCHMARK' },
    heading: {
      pl: 'DLACZEGO ZWYKŁY ABONAMENT KOŃCZY SIĘ PO KILKUNASTU SEKUNDACH.',
      en: 'WHY STANDARD PLANS RUN OUT IN FOURTEEN SECONDS.',
    },
    sub: {
      pl: 'Zamiast prosić o wsparcie „na oko”, policzyłem dokładny koszt wyprodukowania serialu o długości Cobra Kai (6 sezonów, 65 odcinków, 38 godz. 04 min) na flagowych modelach Higgsfield.',
      en: 'Instead of asking for backing on guesswork, I ran the exact credit math required to produce a Cobra Kai-length action series (6 seasons, 65 episodes, 38h 04m) across Higgsfield’s flagship engines.',
    },
    step1Label: { pl: '1. WYBIERZ SKALĘ PRODUKCJI', en: '1. SELECT PRODUCTION SCOPE' },
    step2Label: { pl: '2. WYBIERZ MODEL / PIPELINE', en: '2. SELECT MODEL / PIPELINE' },
    step3Label: { pl: '3. MNOŻNIK DUBLI (REALIZM KASKADERSKI)', en: '3. SHOOTING RATIO (STUNT REALISM)' },
    totalCreditsLabel: { pl: 'WYMAGANY BUDŻET KREDYTÓW', en: 'REQUIRED CREDIT BUDGET' },
    effRateLabel: { pl: 'EFEKTYWNY KOSZT 1 S GOTOWEGO FILMU', en: 'EFFECTIVE COST PER FINISHED SECOND' },
    runtimeLabel: { pl: 'CZAS GOTOWEGO MATERIAŁU', en: 'FINISHED SCREEN RUNTIME' },
    compareHeading: {
      pl: 'Zderzenie ze zwykłymi planami miesięcznymi (przy tym samym modelu i mnożniku):',
      en: 'Compared against standard monthly plans (at the exact same model & shooting ratio):',
    },
    planPlusLabel: { pl: 'Plan Plus (1 200 kr / mies.)', en: 'Plus Plan (1,200 cr / mo)' },
    planUltraLabel: { pl: 'Plan Ultra 9K (9 000 kr / mies.)', en: 'Ultra 9K Plan (9,000 cr / mo)' },
    planGrantLabel: { pl: 'Filmmaker Grant (200 000 kr)', en: 'Filmmaker Grant (200,000 cr)' },
    strategyTitle: { pl: 'REALNY PLAN ETAPOWANIA (MILESTONE PITCH)', en: 'PHASED PRODUCTION ASK (MILESTONE PITCH)' },
    strategyBody: {
      pl: 'Nikt rozsądny nie prosi w ciemno o 12 milionów kredytów na 6 sezonów. Cel numer jeden to pakiet 150 000 – 250 000 kredytów (grant / Higgsfield Talent / partnerstwo) na zamknięcie pełnego, 35-minutowego odcinka pilotażowego w 1080p — a przy dowiezieniu jakości i widowni skalowanie produkcji odcinek po odcinku do pełnego Sezonu 1 (~1,1–1,8 mln kr).',
      en: 'No serious producer asks for 12 million credits upfront out of thin air. Milestone 1 is a 150,000–250,000 credit allocation (Filmmaker Grant / Higgsfield Talent / partnership) to deliver a complete 35-minute 1080p pilot — then scaling episode by episode into Season 1 (~1.1M–1.8M cr) once quality and audience retention prove out.',
    },
  },
  contactSheet: {
    sectionNum: '05',
    kicker: { pl: 'STYKÓWKA REŻYSERSKA · 8 KLATEK 16:9', en: 'DIRECTOR CONTACT SHEET · 8 FRAMES 16:9' },
    heading: {
      pl: 'SPÓJNOŚĆ TWARZY, ŚWIATŁA I RUCHU KADR PO KADRZE.',
      en: 'CONTINUITY OF FACES, LIGHT, AND MOTION FRAME BY FRAME.',
    },
    sub: {
      pl: 'Prawdziwe, nieupiększane klatki wyjęte bezpośrednio z obu filmów. Kliknij dowolny kadr, żeby otworzyć pełny podgląd z notatką reżyserską.',
      en: 'Unretouched frames pulled straight from both films. Click any frame to inspect full size with director notes.',
    },
    openFrameLabel: { pl: 'Powiększ kadr', en: 'Inspect Frame' },
  },
  footer: {
    sectionNum: '06',
    kicker: { pl: 'O REŻYSERZE · BEZPOŚREDNI KONTAKT', en: 'ABOUT THE DIRECTOR · DIRECT CONTACT' },
    heading: {
      pl: 'ZAKRĘĆMY PEŁNY PILOT.',
      en: 'LET’S BUILD THE FULL PILOT.',
    },
    bio: {
      pl: 'Nazywam się Jakub Sieradzki. Jestem niezależnym twórcą z Polski — nie stoi za mną żadne studio, dom produkcyjny ani budżet reklamowy. Przez 263 kredyty na podstawowym planie udowodniłem, że da się utrzymać dwójkę wyrazistych bohaterów, polskie dialogi i twardą, przyziemną choreografię walki przez 4,5 minuty ciągłej historii. Szukam wsparcia kredytowego lub wejścia do programu partnerskiego Higgsfield, żeby zrealizować pełny 35-minutowy pilot, a w zamian dzielić się pełnym, otwartym workflow z najtrudniejszych scen kontaktowych.',
      en: 'My name is Jakub Sieradzki. I am an independent filmmaker from Poland with no studio, production house, or ad budget behind me. With 263 credits on a basic plan, I proved you can hold two distinct leads, dialogue, and grounded close-quarters fight choreography across 4.5 minutes of continuous narrative. I am looking for credit backing or partnership via Higgsfield to deliver a full 35-minute pilot, while sharing open workflows and honest stress-test data from contact-heavy action scenes.',
    },
    emailBtn: { pl: 'Napisz e-mail', en: 'Send Email' },
    copyBtn: { pl: 'Kopiuj adres e-mail', en: 'Copy Email Address' },
    copiedBtn: { pl: 'Skopiowano adres!', en: 'Email Copied!' },
    igBtn: { pl: 'Instagram @cinereels.ai', en: 'Instagram @cinereels.ai' },
    hfBtn: { pl: 'Profil Higgsfield @bauhauslion2679', en: 'Higgsfield @bauhauslion2679' },
    bottomNote: {
      pl: 'Wszystkie kadry i filmy na tej stronie pochodzą z autorskich projektów Jakuba Sieradzkiego wygenerowanych na Higgsfield AI (grudzień 2026).',
      en: 'All frames and films on this site come directly from original projects by Jakub Sieradzki generated on Higgsfield AI (December 2026).',
    },
  },
};
