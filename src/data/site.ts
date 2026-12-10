// Content that changes most often lives here, so updating the site rarely
// means touching markup. Colors are one of the four primaries:
// "b" blue, "r" red, "y" yellow, "g" green.

import { emailLink } from "./contact";

export type Primary = "b" | "r" | "y" | "g";

// A short statement from the group leader, shown on a sheet of paper under the
// hero. Leave `text` empty until Alex has written it: an empty statement shows
// a marked draft in `npm run dev` and nothing on the published site.
export const statement = {
  text: "",
  author: "Alexander Sebastian Hauser",
  role: "Group leader",
};

// Ways to join or work with the group. Used on the homepage and /opportunities.
export const joinOptions = [
  {
    title: "Current positions",
    short: "PhD and postdoc positions on the UCPH job portal.",
    body: "Find advertised PhD and postdoctoral positions on the University of Copenhagen job portal. Each listing has its own deadline and application form.",
    label: "Browse UCPH vacancies",
    href: "https://employment.ku.dk/all-vacancies/",
    color: "b",
  },
  {
    title: "Visit the lab",
    short: "Spend a research period with us in Copenhagen.",
    body: "Interested in spending a research period abroad in Copenhagen? Tell us where you study or work, your preferred dates and the question you would like to explore.",
    label: "Enquire about a visit",
    href: emailLink("Research visit in Copenhagen"),
    color: "g",
  },
  {
    title: "Thesis projects",
    short: "MSc and exchange projects, computational or experimental.",
    body: "Get in touch about an MSc or exchange project in computational biology or experimental pharmacology. Include your programme and the methods you would like to learn.",
    label: "Discuss a thesis project",
    href: emailLink("Thesis or exchange project"),
    color: "y",
  },
  {
    title: "Collaborate",
    short: "A dataset, assay or model that overlaps with our work.",
    body: "Have a dataset, assay or modelling question that overlaps with our work? Send a short description of the project and what you would like to do together.",
    label: "Start a collaboration",
    href: emailLink("Research collaboration"),
    color: "r",
  },
] satisfies {
  title: string;
  short: string;
  body: string;
  label: string;
  href: string;
  color: Primary;
}[];

export const GROUP_PAGE =
  "https://drug.ku.dk/research-sections/pharmaceutical-informatics/pharmacoinformatics/";

export const CPDSE_PAGE = "https://cpdse.dk/";

export const researchLines = [
  {
    title: "Pharmacogenomics and personalised medicine",
    text: "Two people can carry different versions of the same drug target. We study which GPCR variants change receptor function and how those differences relate to human health.",
    icon: "variant",
    color: "b",
    link: "GIP receptor variants and metabolic traits",
    href: "https://doi.org/10.1038/s42255-024-01061-4",
  },
  {
    title: "Peptide–receptor pairs across species",
    text: "Which receptor recognises a peptide from another species? We look for sequences that evolved together and model how the peptide fits into the receptor.",
    icon: "peptide",
    color: "y",
    link: "Predicting peptide binding to GPCRs",
    href: "https://doi.org/10.1093/bib/bbaf186",
  },
  {
    title: "Molecular pharmacology of GPCRs",
    text: "A ligand can activate several signalling pathways through the same receptor. We measure G protein activation and β-arrestin recruitment to see how ligands and receptor variants change the response.",
    icon: "signalling",
    color: "r",
    link: "Mapping GPCR–G protein coupling",
    href: "https://doi.org/10.7554/eLife.74107",
  },
] as const;
