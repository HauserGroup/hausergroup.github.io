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

export const GITHUB_ORG = "https://github.com/HauserGroup";

export const researchLines = [
  {
    slug: "pharmacogenomics",
    href: "/research/pharmacogenomics/",
    title: "Pharmacogenomics and personalised medicine",
    text: "Two people can carry different versions of the same drug target. We study which GPCR variants change receptor function and how those differences relate to human health.",
    description:
      "How human GPCR genetic variants alter receptor signalling, drug efficacy and adverse responses, combining cellular assays with biobank cohorts.",
    icon: "variant",
    color: "b",
    overview: [
      "Roughly a third of approved drugs act through G protein-coupled receptors, yet coding variants in these receptors are common in human populations. A single amino-acid substitution in a binding pocket, activation switch or G protein interface can shift potency, alter pathway selectivity or blunt the response to therapy.",
      "We combine population genomics from large biobanks and UK Biobank cohorts with high-throughput cellular signalling assays and interactive databases such as PGxDB to pinpoint which missense variants have functional consequences and connect them to clinical traits and prescription outcomes.",
    ],
    focusAreas: [
      "Cataloguing coding and splice-site variation across all human GPCRs and linking variants to drug response.",
      "Testing clinical receptor variants experimentally across G protein and β-arrestin pathways (such as GIPR variants in metabolic disease).",
      "Integrating genetic, pharmacological and electronic health record data into open resources for precision medicine.",
    ],
    paperDois: [
      "10.1038/s42255-024-01061-4",
      "10.1016/j.metabol.2025.156489",
      "10.1093/nar/gkae1127",
      "10.1016/j.cell.2017.11.033",
    ],
  },
  {
    slug: "peptide-receptor-pairs",
    href: "/research/peptide-receptor-pairs/",
    title: "Peptide–receptor pairs across species",
    text: "Which receptor recognises a peptide from another species? We look for sequences that evolved together and model how the peptide fits into the receptor.",
    description:
      "Mapping peptide–receptor pairs across evolution and modelling how endogenous, orphan and engineered peptides bind GPCRs.",
    icon: "peptide",
    color: "y",
    overview: [
      "Peptides are the largest group of endogenous ligands for GPCRs, yet dozens of peptide receptors remain orphans and many human and cross-species peptide–receptor pairs are still unmapped. Co-evolutionary sequence patterns across animal genomes offer strong clues to which peptides and receptors coevolved as signalling partners.",
      "We develop comparative genomics workflows and benchmark structure-prediction and deep-learning methods to model how linear, cyclic and variant peptides engage receptor orthosteric pockets—spanning endogenous peptidergic systems as well as de novo macrocyclic peptide discovery.",
    ],
    focusAreas: [
      "Phylogenetic and co-evolutionary pairing of orphan receptors with candidate peptide ligands across species.",
      "Benchmarking structure prediction and deep-learning models (including AlphaFold and multimodal architectures) on peptide–GPCR complexes.",
      "Exploring how natural human peptide variation and de novo macrocyclic peptides alter receptor activation and selectivity.",
    ],
    paperDois: [
      "10.1093/bib/bbaf186",
      "10.64898/2026.10.21.760615",
      "10.1038/s43586-026-00503-5",
      "10.1016/j.cell.2019.10.010",
    ],
  },
  {
    slug: "molecular-pharmacology",
    href: "/research/molecular-pharmacology/",
    title: "Molecular pharmacology of GPCRs",
    text: "A ligand can activate several signalling pathways through the same receptor. We measure G protein activation and β-arrestin recruitment to see how ligands and receptor variants change the response.",
    description:
      "Measuring G protein coupling, β-arrestin recruitment, biased agonism and constitutive activity across GPCR classes, isoforms and variants.",
    icon: "signalling",
    color: "r",
    overview: [
      "Receptor activation is rarely a simple on/off switch. Depending on the receptor conformation, ligands can preferentially engage subsets of heterotrimeric G proteins or β-arrestin transducers, and isoforms or conserved micro-switches can rewire baseline activity and pathway bias.",
      "We combine BRET-based biosensor assays with structural bioinformatics and quantitative curve modelling (such as CurveBook) to build quantitative maps of GPCR–G protein selectivity across classes, isoforms, and orphan receptors.",
    ],
    focusAreas: [
      "Systematically profiling G protein and β-arrestin coupling across GPCR families, isoforms (such as dopamine D2L/D2S), and orphan receptors like GPR139.",
      "Mapping structural determinants of receptor activation and G-protein selectivity across classes and conserved sequence motifs.",
      "Quantifying ligand bias, crosstalk between co-expressed receptors (such as GLP-1R and GIPR), and constitutive endocytosis.",
    ],
    paperDois: [
      "10.7554/eLife.74107",
      "10.1111/bph.70606",
      "10.1111/bph.16388",
      "10.1016/j.chembiol.2026.06.003",
      "10.1038/s41594-021-00674-7",
      "10.1038/nature22070",
    ],
  },
] as const;
