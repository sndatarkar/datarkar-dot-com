/**
 * The bookshelf. Shelves are split by language first, then genre — add a book by
 * dropping a line into the right shelf, or add a shelf; /bookshelf renders
 * whatever is here, in this order.
 *
 * Titles are written the way the spine reads, so Hindi and Marathi books stay in
 * Devanagari with a `roman` transliteration alongside. `isbn` only feeds
 * the page's structured data, so leave it out when unsure.
 */

import type { BookItem } from "@/lib/content";

export type Book = {
  id: string;
  title: string;
  /** Latin-script title, for books whose spine is in Devanagari. */
  roman?: string;
  author?: string;
  isbn?: string;
  /** BCP 47 tag of the title's script/language. Omitted for English. */
  lang?: "hi" | "mr";
};

export type Shelf = { id: string; genre: string; books: Book[] };
export type BookLanguage = { code: "en" | "hi" | "mr"; name: string; shelves: Shelf[] };

const shelf = (id: string, genre: string, books: Book[]): Shelf => ({ id, genre, books });

export const library: BookLanguage[] = [
  {
    code: "en",
    name: "English",
    shelves: [
      shelf("en-startups", "Startups & Building", [
        { id: "zero-to-one", title: "Zero to One", author: "Peter Thiel", isbn: "9780753555200" },
        { id: "doglapan", title: "Doglapan", author: "Ashneer Grover", isbn: "9780670097111" },
        { id: "mom-test", title: "The Mom Test", author: "Rob Fitzpatrick", isbn: "9781492180746" },
        { id: "zero-to-sold", title: "Zero to Sold", author: "Arvid Kahl", isbn: "9783982195728" },
        { id: "make", title: "Make", author: "Pieter Levels" },
        { id: "hooked", title: "Hooked", author: "Nir Eyal", isbn: "9780241184837" },
      ]),
      shelf("en-marketing", "Marketing & Sales", [
        { id: "obviously-awesome", title: "Obviously Awesome", author: "April Dunford", isbn: "9781999023003" },
        { id: "this-is-marketing", title: "This Is Marketing", author: "Seth Godin", isbn: "9780241370148" },
        { id: "super-sales-person", title: "Be a Super Sales Person", author: "Cyrus M Gonda & Dr. Kalim Khan", isbn: "9789380227634" },
      ]),
      shelf("en-leadership", "Leadership & Career", [
        { id: "a2z-of-leadership", title: "A 2 Z of Leadership", author: "Hemant Lodha & Sweta Mor Gupta" },
        { id: "fuel-your-dreams", title: "Fuel Your Dreams", author: "Ketan Deshpande & Santosh Huralikoppi" },
      ]),
      shelf("en-self-help", "Self-Help & Habits", [
        { id: "atomic-habits", title: "Atomic Habits", author: "James Clear", isbn: "9781847941831" },
        { id: "deep-work", title: "Deep Work", author: "Cal Newport", isbn: "9780349411903" },
        { id: "win-friends", title: "How to Win Friends and Influence People", author: "Dale Carnegie", isbn: "9780091906818" },
        { id: "only-takes-a-minute", title: "It Only Takes a Minute to Change Your Life!", author: "Willie Jolley", isbn: "9788183221436" },
        { id: "change-your-life", title: "Change Your Life", author: "Sneh Desai" },
      ]),
      shelf("en-money", "Money & Mindset", [
        { id: "almanack-naval", title: "The Almanack of Naval Ravikant", author: "Eric Jorgenson", isbn: "9781544514215" },
        { id: "magic-of-thinking-rich", title: "The Magic of Thinking Rich", author: "Bhupenddra Singh Raathore" },
      ]),
      shelf("en-spirituality", "Spirituality", [
        { id: "power-of-now", title: "The Power of Now", author: "Eckhart Tolle", isbn: "9788190105910" },
        { id: "inner-engineering", title: "Inner Engineering", author: "Sadhguru", isbn: "9780143428848" },
      ]),
      shelf("en-fiction", "Fiction", [
        { id: "silent-patient", title: "The Silent Patient", author: "Alex Michaelides", isbn: "9781409181637" },
        { id: "reason-is-you", title: "The Reason Is You", author: "Nikita Singh", isbn: "9789353026691" },
      ]),
      shelf("en-essays", "Essays & Politics", [
        { id: "azadi", title: "Azadi: Freedom. Fascism. Fiction.", author: "Arundhati Roy", isbn: "9780241470022" },
      ]),
      shelf("en-reference", "Language & Reference", [
        { id: "prasad-english", title: "Prasad Superhit English Speaking" },
      ]),
    ],
  },
  {
    code: "hi",
    name: "Hindi",
    shelves: [
      shelf("hi-fiction", "Fiction", [
        { id: "gunahon-ka-devta", title: "गुनाहों का देवता", roman: "Gunahon Ka Devta", author: "Dharamvir Bharati", lang: "hi" },
        { id: "october-junction", title: "अक्टूबर जंक्शन", roman: "October Junction", author: "Divya Prakash Dubey", isbn: "9789387464407", lang: "hi" },
        { id: "musafir-cafe", title: "मुसाफ़िर Cafe", roman: "Musafir Cafe", author: "Divya Prakash Dubey", isbn: "9789392820403", lang: "hi" },
        { id: "deewar-mein-ek-khidki", title: "दीवार में एक खिड़की रहती थी", roman: "Deewar Mein Ek Khidki Rehti Thi", author: "Vinod Kumar Shukla", isbn: "9789392820786", lang: "hi" },
        { id: "gunda", title: "गुण्डा एवं अन्य कहानियाँ", roman: "Gunda Evam Anya Kahaniyan", author: "Jaishankar Prasad", lang: "hi" },
      ]),
      shelf("hi-poetry", "Poetry", [
        { id: "deedar", title: "Deedar: Ek Nazar. Ek Nazariya.", author: "Aditya Mahajan" },
      ]),
      shelf("hi-self-help", "Self-Help", [
        { id: "nirnay", title: "निर्णय लेने का आसान तरीका", roman: "Nirnay Lene Ka Aasan Tarika", author: "Sirshree", lang: "hi" },
      ]),
      shelf("hi-spirituality", "Spirituality", [
        { id: "kuch-shabdavali", title: "कुछ शब्दावली", roman: "Kuch Shabdavali", author: "Swami Gitamritananda", lang: "hi" },
        { id: "he-lived-among-us", title: "He Lived Among Us" },
      ]),
    ],
  },
  {
    code: "mr",
    name: "Marathi",
    shelves: [
      shelf("mr-fiction", "Fiction", [
        { id: "don-dhruv", title: "दोन ध्रुव", roman: "Don Dhruv", author: "V. S. Khandekar", isbn: "9788177666410", lang: "mr" },
      ]),
      shelf("mr-historical-fiction", "Historical Fiction", [
        { id: "pavankhind", title: "पावनखिंड", roman: "Pavankhind", author: "Ranjit Desai", isbn: "9788177661835", lang: "mr" },
        { id: "muqaddar", title: "मुकद्दर", roman: "Muqaddar", author: "Swapnil Ramdas Kolte", lang: "mr" },
      ]),
      shelf("mr-memoir", "Memoir", [
        { id: "mazi-janmathep", title: "माझी जन्मठेप", roman: "Mazi Janmathep", author: "V. D. Savarkar", lang: "mr" },
      ]),
    ],
  },
];

export const allBooks: Book[] = library.flatMap((l) => l.shelves.flatMap((s) => s.books));

// Spine colours and heights already used by the homepage shelf in content.ts.
const SPINES = [
  { bg: "#FE5100", text: "#0F1111", accent: "#0F1111" },
  { bg: "#1A1D24", text: "#F2F2F2", accent: "#FF4D93" },
  { bg: "#FFCC1C", text: "#0F1111", accent: "#FE5100" },
  { bg: "#269CEF", text: "#0F1111", accent: "#0F1111" },
  { bg: "#F2F2F2", text: "#0F1111", accent: "#FE5100" },
  { bg: "#4AB765", text: "#0F1111", accent: "#F2F2F2" },
];
const HEIGHTS = ["h-[212px]", "h-[228px]", "h-[206px]", "h-[220px]"];

/** Dresses a shelf's books for the rail; `offset` keeps neighbouring shelves from matching. */
export function shelfItems({ genre, books }: Shelf, offset = 0): BookItem[] {
  return books.map((b, i) => {
    const spine = SPINES[(i + offset) % SPINES.length];
    return {
      id: b.id,
      title: b.title,
      author: b.author ?? "",
      subtitle: b.roman ?? genre,
      spineBg: spine.bg,
      spineText: spine.text,
      accent: spine.accent,
      coverBg: spine.bg,
      coverText: spine.text,
      heightClass: HEIGHTS[(i + offset) % HEIGHTS.length],
      lang: b.lang,
    };
  });
}
