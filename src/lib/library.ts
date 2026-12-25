/**
 * Everything on the Bookshelf page, grouped by language, then genre.
 *
 * The ten books in `bookshelf` (content.ts) keep their colours and notes and
 * also appear on the homepage. The rest are listed here. To add a book, add a
 * line to a shelf, then draw its cover in components/book-cover-art.tsx.
 */
import { bookshelf, type BookItem } from "./content";

export type LibraryBook = Omit<BookItem, "note" | "subtitle"> & {
  /** Why it stuck, in Shubham's words. Optional: shows the author when empty. */
  note?: string;
  /** Shorter title for the spine when the full one doesn't fit. */
  spine?: string;
  /** Latin spelling of a Devanagari title. */
  roman?: string;
  lang?: "hi" | "mr";
};

export type Shelf = { id: string; genre: string; books: LibraryBook[] };
export type LibrarySection = { code: "en" | "hi" | "mr"; language: string; shelves: Shelf[] };

const INK = "#0F1111";
const OFFWHITE = "#F2F2F2";

/** Palette grounds for covers: background, text and the small spine accent. */
const GROUNDS = {
  orange: { bg: "#FE5100", text: INK, accent: INK },
  yellow: { bg: "#FFCC1C", text: INK, accent: "#FE5100" },
  pink: { bg: "#FF4D93", text: INK, accent: "#FFCC1C" },
  blue: { bg: "#269CEF", text: INK, accent: INK },
  green: { bg: "#4AB765", text: INK, accent: OFFWHITE },
  white: { bg: OFFWHITE, text: INK, accent: "#269CEF" },
  slate: { bg: "#1A1D24", text: OFFWHITE, accent: "#FFCC1C" },
} as const;

/** Spine heights, so a shelf looks like a shelf and not a bar chart. */
const HEIGHTS = {
  s: "h-[210px]",
  m: "h-[218px]",
  l: "h-[226px]",
  xl: "h-[234px]",
} as const;

type Extras = Pick<LibraryBook, "spine" | "roman" | "lang" | "note">;

function book(
  id: string,
  title: string,
  author: string,
  ground: keyof typeof GROUNDS,
  height: keyof typeof HEIGHTS,
  extras: Extras = {},
): LibraryBook {
  const { bg, text, accent } = GROUNDS[ground];
  return {
    id,
    title,
    author,
    spineBg: bg,
    spineText: text,
    coverBg: bg,
    coverText: text,
    accent,
    heightClass: HEIGHTS[height],
    ...extras,
  };
}

/** A book that already lives in content.ts. */
function own(id: string): LibraryBook {
  const found = bookshelf.find((b) => b.id === id);
  if (!found) throw new Error(`No book "${id}" in content.ts`);
  return found;
}

export const library: LibrarySection[] = [
  {
    code: "en",
    language: "English",
    shelves: [
      {
        id: "en-startups",
        genre: "Startups & Building",
        books: [
          own("zero-to-one"),
          book("doglapan", "Doglapan", "Ashneer Grover", "pink", "xl"),
          book("mom-test", "The Mom Test", "Rob Fitzpatrick", "yellow", "s"),
          book("zero-to-sold", "Zero to Sold", "Arvid Kahl", "green", "l"),
          book("make", "Make", "Pieter Levels", "slate", "m"),
          book("hooked", "Hooked", "Nir Eyal", "orange", "xl"),
        ],
      },
      {
        id: "en-essays",
        genre: "Essays & Politics",
        books: [
          book("azadi", "Azadi: Freedom. Fascism. Fiction.", "Arundhati Roy", "green", "s", { spine: "Azadi" }),
        ],
      },
      {
        id: "en-marketing",
        genre: "Marketing & Sales",
        books: [
          own("breakthrough-advertising"),
          own("obviously-awesome"),
          own("ogilvy"),
          book("this-is-marketing", "This Is Marketing", "Seth Godin", "white", "xl"),
          book("super-sales-person", "Be a Super Sales Person", "Cyrus M Gonda & Dr. Kalim Khan", "blue", "l", {
            spine: "Super Sales Person",
          }),
        ],
      },
      {
        id: "en-memoir",
        genre: "Memoir & Biography",
        books: [own("shoe-dog"), own("steve-jobs")],
      },
      {
        id: "en-self-help",
        genre: "Self-Help & Habits",
        books: [
          own("atomic-habits"),
          book("deep-work", "Deep Work", "Cal Newport", "slate", "l"),
          book("win-friends", "How to Win Friends and Influence People", "Dale Carnegie", "yellow", "s", {
            spine: "How to Win Friends",
          }),
          book("only-takes-a-minute", "It Only Takes a Minute to Change Your Life!", "Willie Jolley", "orange", "xl", {
            spine: "Only Takes a Minute",
          }),
          book("change-your-life", "Change Your Life", "Sneh Desai", "green", "m"),
        ],
      },
      {
        id: "en-leadership",
        genre: "Leadership & Career",
        books: [
          book("a2z-of-leadership", "A 2 Z of Leadership", "Hemant Lodha & Sweta Mor Gupta", "blue", "l"),
          book("fuel-your-dreams", "Fuel Your Dreams", "Ketan Deshpande & Santosh Huralikoppi", "pink", "m"),
        ],
      },
      {
        id: "en-money",
        genre: "Money & Mindset",
        books: [
          own("naval"),
          own("psychology-of-money"),
          book("magic-of-thinking-rich", "The Magic of Thinking Rich", "Bhupenddra Singh Raathore", "slate", "l", {
            spine: "Magic of Thinking Rich",
          }),
        ],
      },
      {
        id: "en-spirituality",
        genre: "Spirituality & Philosophy",
        books: [
          book("inner-engineering", "Inner Engineering", "Sadhguru", "orange", "l"),
          own("meditations"),
          book("power-of-now", "The Power of Now", "Eckhart Tolle", "yellow", "s"),
        ],
      },
      {
        id: "en-fiction",
        genre: "Fiction",
        books: [
          book("silent-patient", "The Silent Patient", "Alex Michaelides", "white", "l"),
          book("reason-is-you", "The Reason Is You", "Nikita Singh", "pink", "s"),
        ],
      },
      {
        id: "en-language",
        genre: "Language & Reference",
        books: [
          book("prasad-english", "Prasad Superhit English Speaking", "", "blue", "xl", { spine: "Superhit English" }),
        ],
      },
    ],
  },
  {
    code: "hi",
    language: "Hindi",
    shelves: [
      {
        id: "hi-fiction",
        genre: "Fiction",
        books: [
          book("deewar-mein-ek-khidki", "दीवार में एक खिड़की रहती थी", "Vinod Kumar Shukla", "yellow", "l", {
            roman: "Deewar Mein Ek Khidki Rehti Thi",
            lang: "hi",
          }),
          book("gunahon-ka-devta", "गुनाहों का देवता", "Dharamvir Bharati", "white", "s", {
            roman: "Gunahon Ka Devta",
            lang: "hi",
          }),
          book("october-junction", "अक्टूबर जंक्शन", "Divya Prakash Dubey", "orange", "xl", {
            roman: "October Junction",
            lang: "hi",
          }),
          book("musafir-cafe", "मुसाफ़िर Cafe", "Divya Prakash Dubey", "green", "m", {
            roman: "Musafir Cafe",
            lang: "hi",
          }),
          book("gunda", "गुण्डा एवं अन्य कहानियाँ", "Jaishankar Prasad", "slate", "l", {
            roman: "Gunda Evam Anya Kahaniyan",
            lang: "hi",
          }),
        ],
      },
      {
        id: "hi-spirituality",
        genre: "Spirituality",
        books: [
          book("kuch-shabdavali", "कुछ शब्दावली", "Swami Gitamritananda", "orange", "m", {
            roman: "Kuch Shabdavali",
            lang: "hi",
          }),
          book("he-lived-among-us", "He Lived Among Us", "", "blue", "l"),
        ],
      },
      {
        id: "hi-poetry",
        genre: "Poetry",
        books: [
          book("deedar", "Deedar: Ek Nazar. Ek Nazariya.", "Aditya Mahajan", "pink", "m", { spine: "Deedar" }),
        ],
      },
      {
        id: "hi-self-help",
        genre: "Self-Help",
        books: [
          book("nirnay", "निर्णय लेने का आसान तरीका", "Sirshree", "white", "l", {
            roman: "Nirnay Lene Ka Aasan Tarika",
            lang: "hi",
          }),
        ],
      },
    ],
  },
  {
    code: "mr",
    language: "Marathi",
    shelves: [
      {
        id: "mr-historical-fiction",
        genre: "Historical Fiction",
        books: [
          book("pavankhind", "पावनखिंड", "Ranjit Desai", "blue", "l", { roman: "Pavankhind", lang: "mr" }),
          book("muqaddar", "मुकद्दर", "Swapnil Ramdas Kolte", "green", "s", { roman: "Muqaddar", lang: "mr" }),
        ],
      },
      {
        id: "mr-fiction",
        genre: "Fiction",
        books: [book("don-dhruv", "दोन ध्रुव", "V. S. Khandekar", "slate", "m", { roman: "Don Dhruv", lang: "mr" })],
      },
      {
        id: "mr-memoir",
        genre: "Memoir",
        books: [
          book("mazi-janmathep", "माझी जन्मठेप", "V. D. Savarkar", "yellow", "xl", {
            roman: "Mazi Janmathep",
            lang: "mr",
          }),
        ],
      },
    ],
  },
];

export const allBooks: LibraryBook[] = library.flatMap((l) => l.shelves.flatMap((s) => s.books));

export const countBooks = (section: LibrarySection) =>
  section.shelves.reduce((n, shelf) => n + shelf.books.length, 0);

/** ISBN-13s for the page's structured data. Leave a book out when unsure. */
export const ISBNS: Record<string, string> = {
  "zero-to-one": "9780753555200",
  doglapan: "9780670097111",
  "mom-test": "9781492180746",
  "zero-to-sold": "9783982195728",
  hooked: "9780241184837",
  "obviously-awesome": "9781999023003",
  "this-is-marketing": "9780241370148",
  "super-sales-person": "9789380227634",
  "atomic-habits": "9781847941831",
  "deep-work": "9780349411903",
  "win-friends": "9780091906818",
  "only-takes-a-minute": "9788183221436",
  naval: "9781544514215",
  "power-of-now": "9788190105910",
  "inner-engineering": "9780143428848",
  "silent-patient": "9781409181637",
  "reason-is-you": "9789353026691",
  azadi: "9780241470022",
  "october-junction": "9789387464407",
  "musafir-cafe": "9789392820403",
  "deewar-mein-ek-khidki": "9789392820786",
  "don-dhruv": "9788177666410",
  pavankhind: "9788177661835",
};
