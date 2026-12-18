export type Lang = 'de' | 'en';
export type PageKey = 'home' | 'projects' | 'imprint' | 'privacy';

/** Pages that exist in both languages. English is the default, German lives under /de. Blog posts are English only and not listed here. */
export const routes: Record<PageKey, Record<Lang, string>> = {
  home:    { en: '/',        de: '/de' },
  projects: { en: '/projects', de: '/de/projekte' },
  imprint: { en: '/imprint', de: '/de/impressum' },
  privacy: { en: '/privacy', de: '/de/datenschutz' },
};

/** Section anchors on the home page. worker/index.js points old URLs at the English ones. */
export const anchors = {
  projects: { de: 'projekte',  en: 'projects' },
  career:   { de: 'werdegang', en: 'career' },
  ai:       { de: 'ki',        en: 'ai' },
  blog:     { de: 'blog',      en: 'blog' },
  contact:  { de: 'kontakt',   en: 'contact' },
} as const satisfies Record<string, Record<Lang, string>>;

export const ui = {
  de: {
    home: 'Startseite',
    mainNav: 'Hauptnavigation',
    language: 'Sprache',
    mode: 'Zwischen hell und dunkel wechseln',
    nav: { projects: 'Projekte', career: 'Werdegang', ai: 'KI', blog: 'Blog', contact: 'Kontakt' },
    skip: 'Zum Inhalt springen',
    source: 'Quellcode',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    allPosts: 'Alle Beiträge',
    cv: { download: 'Lebenslauf herunterladen', started: 'Download gestartet' },
    ask: {
      open: 'KI fragen',
      close: 'Schließen',
      heading: 'Passt Robert zu Ihrer Stelle?',
      text: 'Ihr KI-Assistent liest diese Seite und ordnet meine Erfahrung ein. Der Text ist vorbereitet, Sie ergänzen nur die Stellenbeschreibung.',
      chatgpt: 'In ChatGPT fragen',
      claude: 'In Claude fragen',
      prompt: 'Bitte lies https://hartings.dev/de und https://hartings.dev/llms.txt. Frag mich zuerst nach der Stellenbeschreibung. Ordne dann ein, welche Erfahrung Robert Hartings dafür mitbringt, und nenne auch, was nicht passt oder offen bleibt.',
    },
  },
  en: {
    home: 'Home',
    mainNav: 'Main navigation',
    language: 'Language',
    mode: 'Switch between light and dark',
    nav: { projects: 'Projects', career: 'Career', ai: 'AI', blog: 'Blog', contact: 'Contact' },
    skip: 'Skip to content',
    source: 'Source code',
    imprint: 'Legal notice',
    privacy: 'Privacy',
    allPosts: 'All posts',
    cv: { download: 'Download CV (German)', started: 'Download started' },
    ask: {
      open: 'Ask AI',
      close: 'Close',
      heading: 'Is Robert a good fit for your role?',
      text: 'Your AI assistant reads this site and compares my experience with the role. The prompt is ready, you just add the job description.',
      chatgpt: 'Ask ChatGPT',
      claude: 'Ask Claude',
      prompt: 'Please read https://hartings.dev and https://hartings.dev/llms.txt. Ask me for the job description first. Then tell me which of Robert Hartings’s experience is relevant, and also what does not fit or is still unclear.',
    },
  },
} as const;
