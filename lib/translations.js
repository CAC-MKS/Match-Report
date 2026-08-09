/**
 * translations.js
 * All UI strings in English and Polish for the public match-report site.
 * Usage: import { useT } from '../lib/translations.js'
 *        const t = useT(lang)
 *        t('passAccuracy') → 'Pass Accuracy' or 'Celność podań'
 */

export const TRANSLATIONS = {
  en: {
    // Nav / header
    backToHome: 'Back to Home',
    matchNotFound: 'Match not found',
    loading: 'Processing match data...',

    // Tabs
    tabSummary: 'Summary',
    tabDistribution: 'Distribution',
    tabPasses: 'Passes',
    tabAttack: 'Attack',
    tabDefense: 'Defense',
    tabPlayer: 'Player',
    tabHighlights: 'Highlights',
    tabNotes: 'Notes',

    // Common
    home: 'Home',
    away: 'Away',
    all: 'All',
    reset: 'Reset',
    close: 'Close',
    clear: 'Clear',
    goal: 'Goal',
    noGoal: 'No Goal',
    half1: '1st Half',
    half2: '2nd Half',
    zoneDef: 'Def',
    zoneMid: 'Mid',
    zoneAtt: 'Att',

    // Gated section
    gatedSectionMessage: 'This section is only visible to logged-in staff.',
    logInToView: 'Log in to view this',

    // LeaderCard
    tapToFlip: 'Tap to Flip',
    runnersUp: 'Runners-up',
    back: 'Back',
    noOtherPlayers: 'No other players',

    // TeamSheetSide
    startingXi: 'Starting XI',
    substitutes: 'Substitutes',
    noneRegistered: 'None Registered',

    // Summary tab
    finalScore: 'Final Score',
    fieldTilt: 'Field Tilt',
    verticality: 'Verticality',
    matchSummary: 'Match Summary',

    // Sections that get gated
    passingNetwork: 'Passing Network',
    passMatrix: 'Pass Matrix',
    defenseMatrix: 'Defense Matrix',
    heatmaps: 'Heatmaps',
    matchAssistant: 'Match Assistant',

    // Match Assistant / chat
    askAboutMatch: 'Ask about this match...',
    matchDataOnly: 'Match Data Only',

    // Language switcher
    langEn: 'EN',
    langPl: 'PL',

    // Home page (public match list)
    welcomeTo: 'Welcome to',
    matchReport: 'Match Report',
    cacAnalytics: 'CAC Analytics',
    poweredByCac: 'Powered by Calcio AC',
    filterLabel: 'Filter:',
    allTournaments: 'All Tournaments',
    allSports: 'All Sports',
    futsal: 'Futsal',
    football: 'Football',
    matchCountSingular: 'match',
    matchCountPlural: 'matches',
    fetchingMatches: 'Fetching match data...',
    noMatchesFound: 'No matches found for this selection.',
    viewReport: 'View Report',
  },

  pl: {
    // Nav / header
    backToHome: 'Powrót do strony głównej',
    matchNotFound: 'Nie znaleziono meczu',
    loading: 'Przetwarzanie danych meczu...',

    // Tabs
    tabSummary: 'Podsumowanie',
    tabDistribution: 'Rozkład gry',
    tabPasses: 'Podania',
    tabAttack: 'Atak',
    tabDefense: 'Obrona',
    tabPlayer: 'Zawodnik',
    tabHighlights: 'Akcje',
    tabNotes: 'Notatki',

    // Common
    home: 'Gospodarze',
    away: 'Goście',
    all: 'Wszystkie',
    reset: 'Reset',
    close: 'Zamknij',
    clear: 'Wyczyść',
    goal: 'Gol',
    noGoal: 'Brak gola',
    half1: '1. połowa',
    half2: '2. połowa',
    zoneDef: 'Obrona',
    zoneMid: 'Środek',
    zoneAtt: 'Atak',

    // Gated section
    gatedSectionMessage: 'Ta sekcja jest widoczna tylko dla zalogowanego personelu.',
    logInToView: 'Zaloguj się, aby zobaczyć',

    // LeaderCard
    tapToFlip: 'Dotknij, aby odwrócić',
    runnersUp: 'Kolejni zawodnicy',
    back: 'Wstecz',
    noOtherPlayers: 'Brak innych zawodników',

    // TeamSheetSide
    startingXi: 'Wyjściowy skład',
    substitutes: 'Rezerwowi',
    noneRegistered: 'Brak zgłoszonych',

    // Summary tab
    finalScore: 'Wynik końcowy',
    fieldTilt: 'Przewaga terytorialna',
    verticality: 'Progresywność gry',
    matchSummary: 'Podsumowanie meczu',

    // Sections that get gated
    passingNetwork: 'Sieć podań',
    passMatrix: 'Macierz podań',
    defenseMatrix: 'Macierz obrony',
    heatmaps: 'Mapy cieplne',
    matchAssistant: 'Asystent meczowy',

    // Match Assistant / chat
    askAboutMatch: 'Zapytaj o ten mecz...',
    matchDataOnly: 'Tylko dane meczu',

    // Language switcher
    langEn: 'EN',
    langPl: 'PL',

    // Home page (public match list)
    welcomeTo: 'Witamy w',
    matchReport: 'Raport meczowy',
    cacAnalytics: 'CAC Analityka',
    poweredByCac: 'Obsługiwane przez Calcio AC',
    filterLabel: 'Filtruj:',
    allTournaments: 'Wszystkie turnieje',
    allSports: 'Wszystkie dyscypliny',
    futsal: 'Futsal',
    football: 'Piłka nożna',
    matchCountSingular: 'mecz',
    matchCountPlural: 'mecze',
    fetchingMatches: 'Pobieranie danych meczu...',
    noMatchesFound: 'Nie znaleziono meczów dla wybranych filtrów.',
    viewReport: 'Zobacz raport',
  },
}

/** Returns a translation function for the given language */
export function useT(lang = 'en') {
  const dict = TRANSLATIONS[lang] ?? TRANSLATIONS.en
  return (key) => dict[key] ?? TRANSLATIONS.en[key] ?? key
}
