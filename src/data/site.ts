// Content of the home page in both languages. Only facts Robert confirmed belong here.
// Customers stay anonymous.
import type { Lang } from '../i18n';

export const email = 'robert@hartings.dev';
export const sourceUrl = 'https://github.com/hartingsdev/hartings.dev';

export const socials = [
  { label: 'GitHub', href: 'https://github.com/hartingsdev' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/robert-hartings/' },
  { label: 'XING', href: 'https://xing.com/profile/Robert_Hartings' },
];

/** Part of the hero sketch that belongs to a claim. */
type Part = 'old' | 'both' | 'new' | 'customer' | 'ai';

interface Claim { part: Part; label: string; start: string; mark: string; proof: string }
export interface Project { id: string; title: string; where: string; text: string; roles: { title: string; text: string }[]; tags: string[] }
interface Teaser { title: string; where: string; text: string; more: string }
interface SmallProject { title: string; where: string; text: string; tags: string[] }

/** Code before and after, split as [before, highlighted, after]. */
interface ReviewCase { label: string; before: [string, string, string]; note: string; after: [string, string, string] }

interface SiteContent {
  title: string;
  description: string;
  name: string;
  claims: Claim[];
  pickLabel: string;
  pause: string;
  resume: string;
  intro: string;
  sketch: {
    system: { alt: string; old: string; oldNote: string; sync: string; new: string; newNote: string; boxes: string[] };
    customer: { alt: string; title: string; customer: string[]; me: string[]; production: string[] };
    ai: { alt: string; title: string; human: string; agent: string; solution: string };
  };
  /** Short version on the home page. */
  projects: { heading: string; thread: string; lead: Teaser; retailer: Teaser; all: string };
  /** Details on the projects page. */
  projectsPage: { description: string; heading: string; intro: string; large: Project[]; small: SmallProject[] };
  chart: { alt: string; old: string; oldNote: string[]; caption: string; parts: { title: string; note?: string }[]; rest: string[] };
  career: { heading: string; today: string; stations: { year: string; title: string; text: string }[] };
  ai: { heading: string; lead: string; review: { start: string; mark: string; pick: string; pause: string; resume: string; ai: string; fixed: string; example: string; cases: ReviewCase[] }; rows: { title: string; text: string; link?: { label: string; href: string } }[] };
  blog: { heading: string };
  contact: { heading: string };
}

const aiPost = { label: 'How I rebuilt this site with Claude Code', href: '/blog/rebuilding-with-claude' };

export const site: Record<Lang, SiteContent> = {
  de: {
    title: 'Robert Hartings, Senior Engineer',
    description: 'Senior Engineer bei itestra, Softwareentwickler und Consultant. Ich ersetze Altsysteme, während der Betrieb weiterläuft, und löse Probleme mit der Technik, die zur Aufgabe passt.',
    name: 'Robert Hartings, Senior\u00a0Engineer bei itestra',
    claims: [
      { part: 'old', label: 'Ablösen', start: 'Ich löse laufende', mark: 'Altsysteme ab.', proof: 'Schritt für Schritt statt mit einem Big Bang. So läuft der Betrieb weiter, und der Kunde hat früh etwas davon.' },
      { part: 'both', label: 'Legacy', start: 'Ich lese Legacy,', mark: 'baue Neues.', proof: 'In fremde Systeme arbeite ich mich schnell ein, egal wie alt sie sind.' },
      { part: 'new', label: 'Einsatz', start: 'Fertig heißt:', mark: 'Menschen nutzen es.', proof: 'Live ist nur der Anfang. Ein System hat erst dann einen Wert, wenn es den Alltag der Leute leichter macht.' },
      { part: 'customer', label: 'Kunde', start: 'Ich berate,', mark: 'bevor es klemmt.', proof: 'Ich bin direkter Ansprechpartner für den Kunden. Klemmt doch etwas, kümmere ich mich im Produktionssupport.' },
      { part: 'ai', label: 'KI', start: 'Ich baue für', mark: 'Mensch und KI-\u2060Agent.', proof: 'Gute Software können beide nutzen. KI-Agenten denke ich deshalb von Anfang an mit.' },
    ],
    pickLabel: 'Aussage auswählen',
    pause: 'Wechsel anhalten',
    resume: 'Wechsel fortsetzen',
    intro: 'Ich bin Softwareentwickler und Consultant. Ich löse die Probleme meiner Kunden und ermögliche Innovation. Ob mit Code, einem fertigen Tool oder KI, entscheidet die Aufgabe.',
    sketch: {
      system: {
        alt: 'Skizze: Das alte System und die neuen Services laufen parallel und werden synchronisiert.',
        old: 'Altsystem', oldNote: 'ein Monolith', sync: 'Sync', new: 'Neues System', newNote: 'einzelne Services',
        boxes: ['Service 1', 'Service 2', 'Service 3', 'Service X'],
      },
      customer: {
        alt: 'Skizze: Der Kunde kommt mit Fragen und Problemen direkt zu mir. Ich berate und helfe, die Produktion läuft weiter.',
        title: 'Direkter Draht', customer: ['Kunde', 'hat Fragen', 'oder Probleme'], me: ['Ich', 'beraten,', 'helfen'], production: ['Produktion', 'läuft weiter'],
      },
      ai: {
        alt: 'Skizze: Ein Mensch und ein KI-Agent arbeiten mit derselben Lösung.',
        title: 'Eine Lösung, zwei Nutzer', human: 'Mensch', agent: 'KI-Agent', solution: 'Lösung',
      },
    },
    projects: {
      heading: 'Projekte',
      thread: 'Ein neues System hat erst dann einen Wert, wenn Menschen es nutzen. Zwei Beispiele: eins aus einem großen Team, eins in Eigenregie.',
      lead: {
        title: 'Vom Monolithen zu einzelnen Services. Im laufenden Betrieb.',
        where: 'itestra, seit Juli 2024',
        text: 'Bei itestra löse ich gewachsene Software für Unternehmenskunden ab. Als Senior gebe ich Kollegen die Richtung vor und leite mehrere Teilprojekte mit.',
        more: 'Mehr zu meiner Rolle',
      },
      retailer: {
        title: 'Die IT eines kleinen Händlers, komplett in meiner Hand.',
        where: 'Nebenbei, seit etwa 2014',
        text: 'Vom Onlineshop bis zum Backup: Ich entscheide, setze um und betreibe es.',
        more: 'Was ich dort mache',
      },
      all: 'Außerdem: eine CTF-Plattform und ein Brainstorming-Board',
    },
    projectsPage: {
      description: 'Projekte von Robert Hartings: Altsysteme ablösen bei itestra, die IT eines kleinen Händlers, eine CTF-Plattform und ein Brainstorming-Board.',
      heading: 'Projekte',
      intro: 'Woran ich arbeite und was mein Anteil daran ist.',
      large: [
        {
          id: 'itestra',
          title: 'Altsysteme ablösen',
          where: 'itestra, seit Juli 2024',
          text: 'Wir stellen Schritt für Schritt um statt mit einem Big Bang. So hat der Kunde früh etwas davon. Solange beide Systeme laufen, sorgen wir dafür, dass sie zusammenpassen.',
          roles: [
            { title: 'Ich übernehme Führung', text: 'Als Senior gebe ich Kollegen die Richtung vor und entscheide, was ins System kommt. Mehrere Teilprojekte leite ich gemeinsam mit einem Kollegen.' },
            { title: 'Ich verantworte zentrale Fachlogik', text: 'Ich kläre mit dem Kunden, wie etwas funktionieren soll, und sorge dafür, dass das System genau das tut.' },
            { title: 'Ich bringe den Kunden weiter', text: 'Ich schlage Verbesserungen vor, lenke ihn zu Lösungen, die sich lohnen, und setze sie um. Klemmt etwas im Betrieb, bin ich direkt ansprechbar.' },
            { title: 'Ich bin Allrounder', text: 'Full-Stack von der Datenbank bis zur Oberfläche, mit Schnittstellen, die auch KI nutzen kann.' },
          ],
          tags: ['Java', 'Spring Boot', 'React', 'SQL', 'REST', 'Legacy'],
        },
        {
          id: 'retailer',
          title: 'IT für einen kleinen Händler',
          where: 'Nebenbei, seit etwa 2014',
          text: 'Hier mache ich alles selbst, von der Entscheidung bis zum Betrieb.',
          roles: [
            { title: 'Onlineshop umgezogen', text: 'Der alte Shop war für Handys nicht gut genug. 2024 bin ich mit mehreren tausend Artikeln von 1&1 zu Shopify gewechselt, habe schlechte Daten aufgeräumt und das Layout neu gebaut.' },
            { title: 'E-Mail selbst betrieben', text: 'Günstiger als vorher, und alle E-Mails lassen sich archivieren.' },
            { title: 'Passwörter sicher teilen', text: 'Ein eigener Passwortmanager schützt die Zugänge und macht das Teilen einfach.' },
            { title: 'Vorbereitet auf Ausfälle', text: 'Geht etwas kaputt, lassen sich die Daten aus Backups zurückholen.' },
          ],
          tags: ['Shopify', 'Datenmigration', 'Linux', 'Self-Hosting'],
        },
      ],
      small: [
        {
          title: 'CTF Lab Platform', where: 'Bachelorarbeit, Hochschule Niederrhein',
          text: 'Teams greifen die Systeme der anderen an und verteidigen ihre eigenen. Die Plattform dafür habe ich für das IT-Sicherheitsmodul neu entworfen: REST-Backend mit FastAPI für Nutzer, Spieleinstellungen und Match-Überwachung, Frontend mit Vue 3 und TypeScript, Redis und SQL für die Daten.',
          tags: ['Python', 'FastAPI', 'Vue 3', 'TypeScript', 'Redis'],
        },
        {
          title: 'brAInstorm', where: 'itestra Coding Camp 2022',
          text: 'Im Siebenerteam gebaut: ein Brainstorming-Board, das Beiträge automatisch nach Inhalt gruppiert. Mit Flask, WebSockets und Vue.js.',
          tags: ['Python', 'Flask', 'Vue.js', 'ML'],
        },
      ],
    },
    chart: {
      alt: 'Schematisch: Aus dem Altsystem, einem Monolithen, gehen nacheinander einzelne Schritte live. Im neuen System wachsen daraus getrennte Blöcke: zuerst der Kernprozess, dann die nächsten, jeder vollständig von der Datenbank bis zur Oberfläche. Das Altsystem läuft so lange weiter.',
      old: 'Altsystem', oldNote: ['Monolith'], caption: 'So gehe ich vor, schematisch: Jeder Prozess zieht komplett um, von der Datenbank bis zur Oberfläche. Jeder Haken ist ein Schritt, der live geht.',
      parts: [{ title: 'Kernprozess' }, { title: 'Nächster Prozess' }, { title: 'Weitere Prozesse' }],
      rest: ['läuft so lange', 'weiter'],
    },
    career: {
      heading: 'Werdegang',
      today: 'heute',
      stations: [
        { year: '2026', title: 'Senior Engineer bei itestra', text: 'Seit Juli 2026' },
        { year: '2024', title: 'Software Engineer bei itestra', text: 'Vollzeit, nach Praktikum und Werkstudentenzeit' },
        { year: '2024', title: 'Master Informatik', text: 'RWTH Aachen, nebenbei Hacking-Wettbewerbe im CTF-Team RWTHCTF' },
        { year: '2020', title: 'Bachelor Informatik', text: 'Hochschule Niederrhein, Abschlussarbeit über eine Attack-Defense-CTF-Plattform' },
        { year: '2017', title: 'Studienbeginn Informatik', text: 'Hochschule Niederrhein' },
      ],
    },
    ai: {
      heading: 'Arbeiten mit KI',
      lead: 'Ich baue Software für Menschen und für KI-Agenten.',
      review: {
        start: 'KI kennt den Code.', mark: 'Ich kenne den Kunden.', pick: 'Beispiel auswählen', pause: 'Wechsel anhalten', resume: 'Wechsel fortsetzen', ai: 'KI schlägt vor', fixed: 'So stimmt es', example: 'Vereinfachte, erfundene Beispiele',
        cases: [
          { label: 'Rabatt', before: ['if (', 'customer.hasDiscount()', ') {\n  price -= discount;\n}'], note: 'Technisch richtig, fachlich falsch. Auf reduzierte Ware gibt es keinen zweiten Rabatt.', after: ['if (customer.hasDiscount()\n    ', '&& !item.isOnSale()', ') {\n  price -= discount;\n}'] },
          { label: 'Angebot', before: ['order.setPrice(\n  ', 'product.currentPrice()', '\n);'], note: 'Technisch richtig, aber nicht vereinbart. Für den Kunden gilt der Preis aus seinem Angebot.', after: ['order.setPrice(\n  ', 'offer.agreedPrice()', '\n);'] },
          { label: 'Anzahlung', before: ['checkout.requestPayment(\n  ', 'order.total()', '\n);'], note: 'Technisch richtig, aber zu viel. Beim Kauf zahlt der Kunde nur einen Teil an.', after: ['checkout.requestPayment(\n  order.total() ', '* depositRate', '\n);'] },
        ],
      },
      rows: [
        { title: 'Im Projektalltag', text: 'KI hilft mir, unbekannten Code zu verstehen, liest bei Reviews als zweites Augenpaar mit und schreibt Tests, manchmal auch nur für den einmaligen Gebrauch.' },
        { title: 'Für den Kunden', text: 'Ich suche nach Abläufen, in denen KI wirklich Arbeit abnimmt. Wo es passt, baue ich Lösungen so, dass auch KI-Agenten sie nutzen können.' },
        { title: 'Als Sparringspartner', text: 'Bevor ich mich festlege, spiele ich Ideen und Lösungswege mit KI durch. Die Entscheidung treffe ich.' },
        { title: 'Diese Website', text: 'In drei Tagen neu gebaut, der Code größtenteils von Claude.', link: aiPost },
      ],
    },
    blog: { heading: 'Blog' },
    contact: { heading: 'Schreiben Sie mir' },
  },

  en: {
    title: 'Robert Hartings, Senior Engineer',
    description: 'Senior Engineer at itestra, software developer and consultant. I replace legacy systems while the business keeps running, and I pick the technology that fits the problem.',
    name: 'Robert Hartings, Senior\u00a0Engineer at itestra',
    claims: [
      { part: 'old', label: 'Replace', start: 'I replace live', mark: 'legacy systems.', proof: 'One piece at a time, not all at once. The business keeps running, and customers see results early.' },
      { part: 'both', label: 'Legacy', start: 'I read legacy code', mark: 'and build what’s next.', proof: 'I get up to speed quickly in unfamiliar systems, no matter how old they are.' },
      { part: 'new', label: 'In use', start: 'It’s done when', mark: 'people use it.', proof: 'Going live is just the start. What counts is that it makes people’s work easier.' },
      { part: 'customer', label: 'Customer', start: 'I speak up', mark: 'before things break.', proof: 'Customers talk to me directly. If something does break, I’m there for production support.' },
      { part: 'ai', label: 'AI', start: 'I build for', mark: 'people and AI agents.', proof: 'Good software works for both, so I plan for AI agents from the start.' },
    ],
    pickLabel: 'Choose a statement',
    pause: 'Pause rotation',
    resume: 'Resume rotation',
    intro: 'I’m a software developer and consultant. I solve problems for my customers and help them try new things. Sometimes that takes code, sometimes an existing tool or AI.',
    sketch: {
      system: {
        alt: 'Sketch: The old system and the new services run in parallel and are kept in sync.',
        old: 'Old system', oldNote: 'one monolith', sync: 'Sync', new: 'New system', newNote: 'separate services',
        boxes: ['Service 1', 'Service 2', 'Service 3', 'Service X'],
      },
      customer: {
        alt: 'Sketch: The customer brings questions and problems straight to me. I advise and help, and production keeps running.',
        title: 'Direct line', customer: ['Customer', 'has questions', 'or problems'], me: ['Me', 'advise,', 'help'], production: ['Production', 'keeps running'],
      },
      ai: {
        alt: 'Sketch: A person and an AI agent work with the same solution.',
        title: 'One solution, two users', human: 'Person', agent: 'AI agent', solution: 'Solution',
      },
    },
    projects: {
      heading: 'Projects',
      thread: 'Software is only worth something when people use it. Here are two projects: one with a large team, one on my own.',
      lead: {
        title: 'Breaking up a monolith while the business keeps running.',
        where: 'itestra, since July 2024',
        text: 'At itestra, I replace legacy software for enterprise customers. As a senior engineer, I set the direction for colleagues and co-lead several subprojects.',
        more: 'More about my role',
      },
      retailer: {
        title: 'A small retailer’s IT, all in my hands.',
        where: 'On the side, since around 2014',
        text: 'From the online shop to the backups: I plan it, build it and run it.',
        more: 'What I do there',
      },
      all: 'Also: a CTF platform and a brainstorming board',
    },
    projectsPage: {
      description: 'Projects by Robert Hartings: replacing legacy systems at itestra, IT for a small retailer, a CTF platform and a brainstorming board.',
      heading: 'Projects',
      intro: 'What I work on, and what my part is.',
      large: [
        {
          id: 'itestra',
          title: 'Replacing legacy systems',
          where: 'itestra, since July 2024',
          text: 'We move one piece at a time, so customers see results early. Until the old system is gone, we keep both in sync.',
          roles: [
            { title: 'I take the lead', text: 'I set the direction for colleagues and decide what goes into the system. A colleague and I lead several subprojects together.' },
            { title: 'I’m responsible for core business logic', text: 'I talk to the customer about what they need and make sure the system does it.' },
            { title: 'I help customers move forward', text: 'I suggest improvements, steer them toward solutions that pay off, and build them. If something breaks in production, they can reach me directly.' },
            { title: 'I work across the stack', text: 'From the database to the user interface, with APIs that AI can use too.' },
          ],
          tags: ['Java', 'Spring Boot', 'React', 'SQL', 'REST', 'Legacy'],
        },
        {
          id: 'retailer',
          title: 'IT for a small retailer',
          where: 'On the side, since around 2014',
          text: 'I do everything here myself, from the decisions to day-to-day operations.',
          roles: [
            { title: 'Moved the online shop', text: 'The old shop wasn’t good enough on phones. In 2024, I moved several thousand products from 1&1 to Shopify, cleaned up bad data and rebuilt the layout.' },
            { title: 'Self-hosted email', text: 'It costs less than before, and every email can be archived.' },
            { title: 'Safe password sharing', text: 'A self-hosted password manager protects the logins and makes them easy to share.' },
            { title: 'Ready for outages', text: 'If something breaks, the data can be restored from backups.' },
          ],
          tags: ['Shopify', 'Data migration', 'Linux', 'Self-hosting'],
        },
      ],
      small: [
        {
          title: 'CTF Lab Platform', where: 'Bachelor’s thesis, Hochschule Niederrhein',
          text: 'Teams attack each other’s systems and defend their own. I redesigned the platform for the IT security course: a REST backend in FastAPI for users, game settings and match monitoring, a frontend in Vue 3 and TypeScript, and Redis and SQL for the data.',
          tags: ['Python', 'FastAPI', 'Vue 3', 'TypeScript', 'Redis'],
        },
        {
          title: 'brAInstorm', where: 'itestra Coding Camp 2022',
          text: 'Built by a team of seven: a brainstorming board that automatically groups ideas by meaning. It uses Flask, WebSockets and Vue.js.',
          tags: ['Python', 'Flask', 'Vue.js', 'ML'],
        },
      ],
    },
    chart: {
      alt: 'Schematic: Single steps leave the old system, a monolith, and go live one after another. In the new system they grow into separate blocks: the core process first, then the next ones, each complete from the database to the user interface. The old system keeps running in the meantime.',
      old: 'Old system', oldNote: ['Monolith'], caption: 'My approach, simplified: each process moves over completely, from the database to the user interface. Each check mark is a step that goes live.',
      parts: [{ title: 'Core process' }, { title: 'Next process' }, { title: 'More processes' }],
      rest: ['keeps running', 'in the meantime'],
    },
    career: {
      heading: 'Career',
      today: 'today',
      stations: [
        { year: '2026', title: 'Senior Engineer at itestra', text: 'Since July 2026' },
        { year: '2024', title: 'Software Engineer at itestra', text: 'Full-time, after an internship and a student job there' },
        { year: '2024', title: 'M.Sc. Computer Science', text: 'RWTH Aachen University, plus hacking competitions with the CTF team RWTHCTF' },
        { year: '2020', title: 'B.Sc. Computer Science', text: 'Hochschule Niederrhein, thesis on an attack-defense CTF platform' },
        { year: '2017', title: 'Started studying Computer Science', text: 'Hochschule Niederrhein' },
      ],
    },
    ai: {
      heading: 'Working with AI',
      lead: 'I build software for people and AI agents.',
      review: {
        start: 'AI knows the code.', mark: 'I know the customer.', pick: 'Choose an example', pause: 'Pause rotation', resume: 'Resume rotation', ai: 'AI suggests', fixed: 'Corrected', example: 'Simplified, made-up examples',
        cases: [
          { label: 'Discount', before: ['if (', 'customer.hasDiscount()', ') {\n  price -= discount;\n}'], note: 'It runs, but it breaks a business rule. Sale items don’t get a second discount.', after: ['if (customer.hasDiscount()\n    ', '&& !item.isOnSale()', ') {\n  price -= discount;\n}'] },
          { label: 'Quote', before: ['order.setPrice(\n  ', 'product.currentPrice()', '\n);'], note: 'It runs, but that’s not the deal. Customers pay the price from their quote.', after: ['order.setPrice(\n  ', 'offer.agreedPrice()', '\n);'] },
          { label: 'Deposit', before: ['checkout.requestPayment(\n  ', 'order.total()', '\n);'], note: 'It runs, but it charges too much. Customers only pay a deposit up front.', after: ['checkout.requestPayment(\n  order.total() ', '* depositRate', '\n);'] },
        ],
      },
      rows: [
        { title: 'In my daily work', text: 'AI helps me understand unfamiliar code, gives a second opinion in reviews and writes tests, sometimes just for one-time use.' },
        { title: 'For customers', text: 'I look for work that AI can really take off people’s hands. Where it makes sense, I build solutions that AI agents can use too.' },
        { title: 'As a sparring partner', text: 'Before I commit to an approach, I talk through ideas and options with AI. The decision is mine.' },
        { title: 'This website', text: 'Rebuilt in three days, with most of the code written by Claude.', link: aiPost },
      ],
    },
    blog: { heading: 'Blog' },
    contact: { heading: 'Get in touch' },
  },
};
