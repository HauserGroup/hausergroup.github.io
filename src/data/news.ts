// Group news items shown in the homepage carousel and on /news/.
// Add new entries at the top (newest first).
//
// Example — short talk or poster prize (no external link needed; optional photo in public/news/):
// {
//   date: "2026-10-12",
//   displayDate: "12 Oct 2026",
//   category: "Poster",
//   title: "Pablo Baceiredo Macho wins Best Poster Prize at the GPCR Symposium",
//   summary: "Presented work on receptor variant signalling at the Copenhagen meeting.",
//   source: "GPCR Symposium · Copenhagen",
//   image: "/news/poster-prize-2026.jpg",
//   imageAlt: "Pablo presenting his poster",
// },
//
// Example — talk or press link:
// {
//   date: "2026-11-04",
//   displayDate: "4 Nov 2026",
//   category: "Talk",
//   title: "Teemu Rönkkö gives a short talk on peptide–receptor pairing",
//   source: "Nordic Pharmacology Meeting",
//   href: "https://example.org/meeting",
// },

export type NewsCategory =
  "Award" | "Grant" | "Fellowship" | "Talk" | "Poster" | "Highlight";

export interface NewsItem {
  date: string;
  displayDate: string;
  category: NewsCategory;
  title: string;
  summary?: string;
  source?: string;
  href?: string;
  image?: string;
  imageAlt?: string;
}

export const newsItems: NewsItem[] = [
  {
    date: "2026-09-17",
    displayDate: "17 Sep 2026",
    category: "Highlight",
    source: "Lundbeck Foundation · Member list (PDF)",
    title: "Marin Matic joins the Lundbeck Foundation Investigator Network",
    href: "https://lundbeckfonden.com/files/media/document/LFIN%20Members.pdf",
  },
  {
    date: "2026-09-03",
    displayDate: "3 Sep 2026",
    category: "Grant",
    source: "University of Copenhagen",
    title:
      "ERC Starting Grant funds DARK-PEP, the lab’s study of how human peptide variation affects GPCR signalling",
    href: "https://drug.ku.dk/news/news-2026/decoding-natures-peptides-to-design-the-medicines-of-tomorrow/",
  },
  {
    date: "2026-04-21",
    displayDate: "21 Apr 2026",
    category: "Fellowship",
    source: "Lundbeck Foundation",
    title:
      "Marin Matic receives a Lundbeck Foundation postdoctoral fellowship for NeuroPepX, an AI platform for discovering bioactive neuropeptides",
    href: "https://lundbeckfonden.com/en/neuropepx-a-modular-ai-platform-bioactive-neuropeptide-discovery",
  },
  {
    date: "2025-12-02",
    displayDate: "2 Dec 2025",
    category: "Award",
    source: "EMBO",
    title: "Alexander Hauser named an EMBO Young Investigator",
    href: "https://www.embo.org/press-releases/twenty-eight-group-leaders-become-embo-young-investigators/",
  },
  {
    date: "2025-06-06",
    displayDate: "6 Jun 2025",
    category: "Award",
    source: "The Young Academy of Denmark",
    title: "Alexander Hauser elected to the Young Academy of Denmark",
    href: "https://youngacademy.dk/da/velkommen-til-nye-medlemmer-af-dua-2/",
  },
  {
    date: "2023",
    displayDate: "2023",
    category: "Highlight",
    source: "Independent Research Fund Denmark",
    title: "Research leader interview with Alexander Sebastian Hauser",
    href: "https://dff.dk/en/our-funded-projects/meet-the-researchers/research-leaders/eksterne-personer-en/research-leaders-2023/alexander-sebastian-hauser/",
  },
  {
    date: "2023-09-27",
    displayDate: "27 Sep 2023",
    category: "Highlight",
    source: "Integrative Structural Biology at the University of Copenhagen",
    title: "Introducing Alexander Hauser",
    href: "https://isbuc.ku.dk/introducing-alexander-hauser/",
  },
];
