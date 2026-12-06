import type { IrregularVerbSeedEntry } from "@/lib/data/irregularVerbsSeed";
import type { VerbLevel } from "@/lib/types";

/**
 * Every verb in the app, grouped by how hard it is to learn.
 *
 * - easy:   everyday A1 verbs you need from day one
 * - medium: A2 verbs for daily life, travel and work
 * - hard:   B1+ verbs: prefixed (be-, ver-, ont-, her-, onder-) or less frequent
 *
 * Each verb in `irregularVerbsSeedData` and `commonVerbsExtraSeedData` must be
 * listed exactly once; the seeding code throws otherwise.
 */
export const verbLevels: Record<VerbLevel, readonly string[]> = {
  easy: [
    "zijn", "hebben", "gaan", "komen", "doen", "maken", "zien", "zeggen",
    "willen", "kunnen", "moeten", "mogen", "weten", "geven", "nemen", "eten",
    "drinken", "slapen", "wonen", "werken", "spelen", "kijken", "lezen",
    "schrijven", "praten", "lopen", "staan", "zitten", "kopen", "betalen",
    "leren", "houden", "vinden", "krijgen", "wachten", "bellen", "koken",
    "luisteren", "horen", "denken",
    // other irregular verbs at this level
    "heten", "spreken", "wassen", "zullen", "ontbijten", "zingen", "vliegen",
    "winnen",
  ],
  medium: [
    "worden", "blijven", "beginnen", "helpen", "zoeken", "vragen", "antwoorden",
    "brengen", "halen", "sturen", "gebruiken", "proberen", "betekenen",
    "begrijpen", "vertellen", "laten", "liggen", "rijden", "fietsen", "reizen",
    "verhuizen", "studeren", "wandelen", "zwemmen", "vallen", "vergeten",
    "onthouden", "kennen", "hopen", "gebeuren", "veranderen", "openen",
    "sluiten", "stoppen", "leggen", "zetten", "verkopen", "leven", "trouwen",
    "bezoeken", "vertrekken", "lachen",
    // other irregular verbs at this level
    "bakken", "breken", "dragen", "hangen", "kiezen", "klimmen", "meten",
    "roepen", "ruiken", "slaan", "snijden", "springen", "stelen", "sterven",
    "trekken", "vangen", "varen", "vechten", "wegen", "schieten", "schrikken",
    "liegen", "raden", "bewegen", "bieden", "bijten", "genezen", "duiken",
    "stijgen", "vriezen", "zwijgen", "stinken", "schenken", "zenden",
  ],
  hard: [
    "bestaan", "ontstaan", "verdienen", "ontvangen", "herhalen", "beslissen",
    "bereiken", "bespreken", "besluiten", "beloven", "ontwikkelen", "verwachten",
    "behandelen", "veroorzaken", "bedoelen", "herkennen", "bewijzen",
    "ontdekken", "verbeteren", "onderzoeken", "overtuigen", "vertrouwen",
    "beschrijven", "bevatten", "vermijden", "verliezen", "vergelijken",
    "verdwijnen", "ervaren", "genieten", "blijken", "lijken", "verbieden",
    "dwingen",
    // less frequent irregular verbs
    "bederven", "bedriegen", "bevallen", "bidden", "binden", "blazen", "braden",
    "buigen", "drijven", "fluiten", "gieten", "glijden", "glimmen", "graven",
    "klinken", "knijpen", "krimpen", "kruipen", "laden", "lijden", "ontwerpen",
    "overlijden", "scheiden", "schelden", "scheren", "schijnen", "schuiven",
    "slijpen", "sluipen", "smelten", "snuiten", "snuiven", "spijten", "spuiten",
    "steken", "strijden", "strijken", "verraden", "verwijten", "verzinnen",
    "vouwen", "werpen", "wijzen", "wrijven", "zinken", "zuigen",
  ],
};

export type ExtraVerbSeedEntry = IrregularVerbSeedEntry & {
  /** Irregular verbs also show up in the irregular-verbs list. */
  irregular: boolean;
};

/** Common verbs that are not already in the irregular-verbs seed. */
export const commonVerbsExtraSeedData: ExtraVerbSeedEntry[] = [
  // easy
  { infinitive: "maken", pastSingular: "maakte", pastPlural: "maakten", pastParticiple: "gemaakt", auxiliary: "hebben", irregular: false, translations: { en: "to make", ru: "делать" } },
  { infinitive: "wonen", pastSingular: "woonde", pastPlural: "woonden", pastParticiple: "gewoond", auxiliary: "hebben", irregular: false, translations: { en: "to live (reside)", ru: "жить (проживать)" } },
  { infinitive: "werken", pastSingular: "werkte", pastPlural: "werkten", pastParticiple: "gewerkt", auxiliary: "hebben", irregular: false, translations: { en: "to work", ru: "работать" } },
  { infinitive: "spelen", pastSingular: "speelde", pastPlural: "speelden", pastParticiple: "gespeeld", auxiliary: "hebben", irregular: false, translations: { en: "to play", ru: "играть" } },
  { infinitive: "praten", pastSingular: "praatte", pastPlural: "praatten", pastParticiple: "gepraat", auxiliary: "hebben", irregular: false, translations: { en: "to talk", ru: "разговаривать" } },
  { infinitive: "betalen", pastSingular: "betaalde", pastPlural: "betaalden", pastParticiple: "betaald", auxiliary: "hebben", irregular: false, translations: { en: "to pay", ru: "платить" } },
  { infinitive: "leren", pastSingular: "leerde", pastPlural: "leerden", pastParticiple: "geleerd", auxiliary: "hebben", irregular: false, translations: { en: "to learn", ru: "учить" } },
  { infinitive: "wachten", pastSingular: "wachtte", pastPlural: "wachtten", pastParticiple: "gewacht", auxiliary: "hebben", irregular: false, translations: { en: "to wait", ru: "ждать" } },
  { infinitive: "bellen", pastSingular: "belde", pastPlural: "belden", pastParticiple: "gebeld", auxiliary: "hebben", irregular: false, translations: { en: "to call (phone)", ru: "звонить" } },
  { infinitive: "koken", pastSingular: "kookte", pastPlural: "kookten", pastParticiple: "gekookt", auxiliary: "hebben", irregular: false, translations: { en: "to cook", ru: "готовить" } },
  { infinitive: "luisteren", pastSingular: "luisterde", pastPlural: "luisterden", pastParticiple: "geluisterd", auxiliary: "hebben", irregular: false, translations: { en: "to listen", ru: "слушать" } },
  { infinitive: "horen", pastSingular: "hoorde", pastPlural: "hoorden", pastParticiple: "gehoord", auxiliary: "hebben", irregular: false, translations: { en: "to hear", ru: "слышать" } },

  // medium
  { infinitive: "antwoorden", pastSingular: "antwoordde", pastPlural: "antwoordden", pastParticiple: "geantwoord", auxiliary: "hebben", irregular: false, translations: { en: "to answer", ru: "отвечать" } },
  { infinitive: "halen", pastSingular: "haalde", pastPlural: "haalden", pastParticiple: "gehaald", auxiliary: "hebben", irregular: false, translations: { en: "to fetch", ru: "приносить, забирать" } },
  { infinitive: "sturen", pastSingular: "stuurde", pastPlural: "stuurden", pastParticiple: "gestuurd", auxiliary: "hebben", irregular: false, translations: { en: "to send", ru: "отправлять" } },
  { infinitive: "gebruiken", pastSingular: "gebruikte", pastPlural: "gebruikten", pastParticiple: "gebruikt", auxiliary: "hebben", irregular: false, translations: { en: "to use", ru: "использовать" } },
  { infinitive: "proberen", pastSingular: "probeerde", pastPlural: "probeerden", pastParticiple: "geprobeerd", auxiliary: "hebben", irregular: false, translations: { en: "to try", ru: "пробовать" } },
  { infinitive: "betekenen", pastSingular: "betekende", pastPlural: "betekenden", pastParticiple: "betekend", auxiliary: "hebben", irregular: false, translations: { en: "to mean", ru: "означать" } },
  { infinitive: "vertellen", pastSingular: "vertelde", pastPlural: "vertelden", pastParticiple: "verteld", auxiliary: "hebben", irregular: false, translations: { en: "to tell", ru: "рассказывать" } },
  { infinitive: "fietsen", pastSingular: "fietste", pastPlural: "fietsten", pastParticiple: "gefietst", auxiliary: "hebben/zijn", irregular: false, translations: { en: "to cycle", ru: "ездить на велосипеде" } },
  { infinitive: "reizen", pastSingular: "reisde", pastPlural: "reisden", pastParticiple: "gereisd", auxiliary: "hebben/zijn", irregular: false, translations: { en: "to travel", ru: "путешествовать" } },
  { infinitive: "verhuizen", pastSingular: "verhuisde", pastPlural: "verhuisden", pastParticiple: "verhuisd", auxiliary: "zijn", irregular: false, translations: { en: "to move (house)", ru: "переезжать" } },
  { infinitive: "studeren", pastSingular: "studeerde", pastPlural: "studeerden", pastParticiple: "gestudeerd", auxiliary: "hebben", irregular: false, translations: { en: "to study", ru: "учиться" } },
  { infinitive: "wandelen", pastSingular: "wandelde", pastPlural: "wandelden", pastParticiple: "gewandeld", auxiliary: "hebben/zijn", irregular: false, translations: { en: "to walk", ru: "гулять" } },
  { infinitive: "onthouden", pastSingular: "onthield", pastPlural: "onthielden", pastParticiple: "onthouden", auxiliary: "hebben", irregular: true, translations: { en: "to remember", ru: "запоминать" } },
  { infinitive: "kennen", pastSingular: "kende", pastPlural: "kenden", pastParticiple: "gekend", auxiliary: "hebben", irregular: false, translations: { en: "to know (be familiar with)", ru: "знать (быть знакомым)" } },
  { infinitive: "hopen", pastSingular: "hoopte", pastPlural: "hoopten", pastParticiple: "gehoopt", auxiliary: "hebben", irregular: false, translations: { en: "to hope", ru: "надеяться" } },
  { infinitive: "gebeuren", pastSingular: "gebeurde", pastPlural: "gebeurden", pastParticiple: "gebeurd", auxiliary: "zijn", irregular: false, translations: { en: "to happen", ru: "происходить" } },
  { infinitive: "veranderen", pastSingular: "veranderde", pastPlural: "veranderden", pastParticiple: "veranderd", auxiliary: "hebben/zijn", irregular: false, translations: { en: "to change", ru: "менять(ся)" } },
  { infinitive: "openen", pastSingular: "opende", pastPlural: "openden", pastParticiple: "geopend", auxiliary: "hebben", irregular: false, translations: { en: "to open", ru: "открывать" } },
  { infinitive: "stoppen", pastSingular: "stopte", pastPlural: "stopten", pastParticiple: "gestopt", auxiliary: "hebben/zijn", irregular: false, translations: { en: "to stop", ru: "останавливать(ся)" } },
  { infinitive: "leggen", pastSingular: "legde", pastPlural: "legden", pastParticiple: "gelegd", auxiliary: "hebben", irregular: false, translations: { en: "to lay, to put", ru: "класть" } },
  { infinitive: "zetten", pastSingular: "zette", pastPlural: "zetten", pastParticiple: "gezet", auxiliary: "hebben", irregular: false, translations: { en: "to put, to set", ru: "ставить" } },
  { infinitive: "verkopen", pastSingular: "verkocht", pastPlural: "verkochten", pastParticiple: "verkocht", auxiliary: "hebben", irregular: true, translations: { en: "to sell", ru: "продавать" } },
  { infinitive: "leven", pastSingular: "leefde", pastPlural: "leefden", pastParticiple: "geleefd", auxiliary: "hebben", irregular: false, translations: { en: "to live (be alive)", ru: "жить" } },
  { infinitive: "trouwen", pastSingular: "trouwde", pastPlural: "trouwden", pastParticiple: "getrouwd", auxiliary: "hebben/zijn", irregular: false, translations: { en: "to marry", ru: "жениться, выходить замуж" } },

  // hard
  { infinitive: "bestaan", pastSingular: "bestond", pastPlural: "bestonden", pastParticiple: "bestaan", auxiliary: "hebben", irregular: true, translations: { en: "to exist", ru: "существовать" } },
  { infinitive: "ontstaan", pastSingular: "ontstond", pastPlural: "ontstonden", pastParticiple: "ontstaan", auxiliary: "zijn", irregular: true, translations: { en: "to arise", ru: "возникать" } },
  { infinitive: "verdienen", pastSingular: "verdiende", pastPlural: "verdienden", pastParticiple: "verdiend", auxiliary: "hebben", irregular: false, translations: { en: "to earn, to deserve", ru: "зарабатывать, заслуживать" } },
  { infinitive: "ontvangen", pastSingular: "ontving", pastPlural: "ontvingen", pastParticiple: "ontvangen", auxiliary: "hebben", irregular: true, translations: { en: "to receive", ru: "получать" } },
  { infinitive: "herhalen", pastSingular: "herhaalde", pastPlural: "herhaalden", pastParticiple: "herhaald", auxiliary: "hebben", irregular: false, translations: { en: "to repeat", ru: "повторять" } },
  { infinitive: "beslissen", pastSingular: "besliste", pastPlural: "beslisten", pastParticiple: "beslist", auxiliary: "hebben", irregular: false, translations: { en: "to decide", ru: "решать" } },
  { infinitive: "bereiken", pastSingular: "bereikte", pastPlural: "bereikten", pastParticiple: "bereikt", auxiliary: "hebben", irregular: false, translations: { en: "to reach, to achieve", ru: "достигать" } },
  { infinitive: "bespreken", pastSingular: "besprak", pastPlural: "bespraken", pastParticiple: "besproken", auxiliary: "hebben", irregular: true, translations: { en: "to discuss", ru: "обсуждать" } },
  { infinitive: "besluiten", pastSingular: "besloot", pastPlural: "besloten", pastParticiple: "besloten", auxiliary: "hebben", irregular: true, translations: { en: "to decide, to conclude", ru: "решать, заключать" } },
  { infinitive: "beloven", pastSingular: "beloofde", pastPlural: "beloofden", pastParticiple: "beloofd", auxiliary: "hebben", irregular: false, translations: { en: "to promise", ru: "обещать" } },
  { infinitive: "ontwikkelen", pastSingular: "ontwikkelde", pastPlural: "ontwikkelden", pastParticiple: "ontwikkeld", auxiliary: "hebben", irregular: false, translations: { en: "to develop", ru: "развивать" } },
  { infinitive: "verwachten", pastSingular: "verwachtte", pastPlural: "verwachtten", pastParticiple: "verwacht", auxiliary: "hebben", irregular: false, translations: { en: "to expect", ru: "ожидать" } },
  { infinitive: "behandelen", pastSingular: "behandelde", pastPlural: "behandelden", pastParticiple: "behandeld", auxiliary: "hebben", irregular: false, translations: { en: "to treat, to handle", ru: "обращаться, лечить" } },
  { infinitive: "veroorzaken", pastSingular: "veroorzaakte", pastPlural: "veroorzaakten", pastParticiple: "veroorzaakt", auxiliary: "hebben", irregular: false, translations: { en: "to cause", ru: "вызывать, причинять" } },
  { infinitive: "bedoelen", pastSingular: "bedoelde", pastPlural: "bedoelden", pastParticiple: "bedoeld", auxiliary: "hebben", irregular: false, translations: { en: "to mean, to intend", ru: "иметь в виду" } },
  { infinitive: "herkennen", pastSingular: "herkende", pastPlural: "herkenden", pastParticiple: "herkend", auxiliary: "hebben", irregular: false, translations: { en: "to recognise", ru: "узнавать" } },
  { infinitive: "bewijzen", pastSingular: "bewees", pastPlural: "bewezen", pastParticiple: "bewezen", auxiliary: "hebben", irregular: true, translations: { en: "to prove", ru: "доказывать" } },
  { infinitive: "ontdekken", pastSingular: "ontdekte", pastPlural: "ontdekten", pastParticiple: "ontdekt", auxiliary: "hebben", irregular: false, translations: { en: "to discover", ru: "обнаруживать" } },
  { infinitive: "verbeteren", pastSingular: "verbeterde", pastPlural: "verbeterden", pastParticiple: "verbeterd", auxiliary: "hebben", irregular: false, translations: { en: "to improve", ru: "улучшать" } },
  { infinitive: "onderzoeken", pastSingular: "onderzocht", pastPlural: "onderzochten", pastParticiple: "onderzocht", auxiliary: "hebben", irregular: true, translations: { en: "to investigate", ru: "исследовать" } },
  { infinitive: "overtuigen", pastSingular: "overtuigde", pastPlural: "overtuigden", pastParticiple: "overtuigd", auxiliary: "hebben", irregular: false, translations: { en: "to convince", ru: "убеждать" } },
  { infinitive: "vertrouwen", pastSingular: "vertrouwde", pastPlural: "vertrouwden", pastParticiple: "vertrouwd", auxiliary: "hebben", irregular: false, translations: { en: "to trust", ru: "доверять" } },
  { infinitive: "beschrijven", pastSingular: "beschreef", pastPlural: "beschreven", pastParticiple: "beschreven", auxiliary: "hebben", irregular: true, translations: { en: "to describe", ru: "описывать" } },
  { infinitive: "bevatten", pastSingular: "bevatte", pastPlural: "bevatten", pastParticiple: "bevat", auxiliary: "hebben", irregular: false, translations: { en: "to contain", ru: "содержать" } },
];
