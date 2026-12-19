"use client";

import React from "react";
import FilteredGrid from "@/components/FilteredGrid";
import ReferenceCard from "@/components/ReferenceCard";
import { faStar } from "@fortawesome/free-solid-svg-icons";

// Reference data
const REFERENCES_DATA = [
  // Research
  {
    id: "alex-frangi",
    name: "Alejandro Frangi, PhD",
    role: "Director",
    organization: "Christabel Pankhurst Institute",
    location: "Manchester · United Kingdom 🇬🇧",
    category: "Research",
    image: "/people/alex-frangi.webp",
    featured: false,
    socials: {
      website: "https://research.manchester.ac.uk/en/persons/alejandro-frangi",
      linkedin: "https://www.linkedin.com/in/alejandro-frangi/",
      researchgate: "https://www.researchgate.net/profile/Alejandro-Frangi",
      googleScholar: "https://scholar.google.com/citations?user=9fGrB0sAAAAJ",
      email: "alejandro.frangi@manchester.ac.uk",
    },
  },
  {
    id: "lori-bridal",
    name: "Lori Bridal, PhD",
    role: "Research Director",
    organization: "Sorbonne University",
    location: "Paris · France 🇫🇷",
    category: "Research",
    image: "/people/lori-bridal.webp",
    featured: false,
    socials: {
      website: "https://ieee-uffc.org/contact/s-lori-bridal",
      linkedin: "https://www.linkedin.com/in/s-lori-bridal-57262313",
      researchgate: "https://www.researchgate.net/profile/S-Bridal",
      orcid: "https://orcid.org/0000-0001-5053-5423",
      email: "lori.bridal@sorbonne-universite.fr",
    },
  },
  {
    id: "paola-saccomandi",
    name: "Paola Saccomandi, PhD",
    role: "Professor",
    organization: "Politecnico di Milano",
    location: "Milan · Italy 🇮🇹",
    category: "Research",
    image: "/people/paola-saccomandi.webp",
    featured: false,
    socials: {
      website: "https://www.mecc.polimi.it/en/staff/paola.saccomandi",
      linkedin: "https://www.linkedin.com/in/paola-saccomandi-92759561",
      researchgate: "https://www.researchgate.net/profile/Paola-Saccomandi",
      googleScholar:
        "https://scholar.google.it/citations?user=VBOinLAAAAAJ&hl=en",
      email: "paola.saccomandi@polimi.it",
    },
  },
  {
    id: "farid-melgani",
    name: "Farid Melgani, PhD",
    role: "Professor",
    organization: "University of Trento",
    location: "Trento · Italy 🇮🇹",
    category: "Research",
    image: "/people/farid-melgani.webp",
    featured: true,
    socials: {
      website: "https://webapps.unitn.it/du/en/Persona/PER0004197/Didattica",
      linkedin: "https://www.linkedin.com/in/farid-melgani-1a227712",
      researchgate: "https://www.researchgate.net/profile/Farid-Melgani",
      googleScholar:
        "https://scholar.google.com/citations?user=j5MVrE0AAAAJ&hl=en",
      email: "farid.melgani@unitn.it",
    },
  },
  {
    id: "gemma-piella",
    name: "Gemma Piella, PhD",
    role: "Professor",
    organization: "Pompeu Fabra University",
    location: "Barcelona · Spain 🇪🇸",
    category: "Research",
    image: "/people/gemma-piella.webp",
    featured: true,
    socials: {
      website: "https://memoir.icrea.cat/academia_awardees/piella-gemma/",
      linkedin: "https://www.linkedin.com/in/gemma-piella-a234b4/",
      researchgate: "https://www.researchgate.net/profile/Gemma-Piella",
      googleScholar:
        "https://scholar.google.com/citations?user=Q6zjCpsAAAAJ&hl=en",
      email: "gemma.piella@upf.edu",
    },
  },
  {
    id: "pablo-arias",
    name: "Pablo Arias, PhD",
    role: "Assistant Professor",
    organization: "Pompeu Fabra University",
    location: "Barcelona · Spain 🇪🇸",
    category: "Research",
    image: "/people/pablo-arias.webp",
    featured: false,
    socials: {
      website: "https://www.upf.edu/web/pablo-arias",
      linkedin:
        "https://www.linkedin.com/in/pablo-arias-mart%C3%ADnez-132316290/",
      github: "https://github.com/pariasm",
      researchgate: "https://www.researchgate.net/profile/Pablo-Arias-5",
      googleScholar:
        "https://scholar.google.com/citations?user=9XSPStkAAAAJ&hl=en",
      orcid: "https://orcid.org/0000-0002-6961-5156",
      email: "pablo.arias@upf.edu",
    },
  },
  {
    id: "turgut-durduran",
    name: "Turgut Durduran, PhD",
    role: "Medical Optics Group Head",
    organization: "Institute of Photonic Sciences",
    location: "Barcelona · Spain 🇪🇸",
    category: "Research",
    image: "/people/turgut-durduran.webp",
    featured: false,
    socials: {
      website: "https://www.icrea.cat/community/icreas/16857/turgut-durduran/",
      linkedin: "https://www.linkedin.com/in/turgut-durduran-5a47a294",
      researchgate: "https://www.researchgate.net/profile/Turgut-Durduran",
      googleScholar:
        "https://scholar.google.com/citations?user=c7reUlAAAAAJ&hl=en",
      email: "turgut.durduran@icfo.eu",
    },
  },
  {
    id: "maria-ledesma",
    name: "Maria Ledesma, PhD",
    role: "Professor",
    organization: "Technical University of Madrid",
    location: "Madrid · Spain 🇪🇸",
    category: "Research",
    image: "/people/maria-ledesma.webp",
    featured: false,
    socials: {
      website: "https://ieeexplore.ieee.org/author/37327193600",
      linkedin: "https://www.linkedin.com/in/maria-j-ledesma-carbayo-440aa8275",
      googleScholar:
        "https://scholar.google.es/citations?user=jCcBex0AAAAJ&hl=en",
      orcid: "https://orcid.org/0000-0001-6846-3923",
      email: "mj.ledesma@upm.es",
    },
  },
  {
    id: "irene-amerini",
    name: "Irene Amerini, PhD",
    role: "Professor",
    organization: "Sapienza University of Rome",
    location: "Rome · Italy 🇮🇹",
    category: "Research",
    image: "/people/irene-amerini.webp",
    featured: false,
    socials: {
      website: "https://www.diag.uniroma1.it/users/irene_amerini",
      linkedin: "https://www.linkedin.com/in/ireneamerini/",
      researchgate: "https://www.researchgate.net/profile/Irene-Amerini",
      googleScholar:
        "https://scholar.google.com/citations?user=4ZDhr6UAAAAJ&hl=en",
      email: "irene.amerini@uniroma1.it",
    },
  },
  {
    id: "george-azzopardi",
    name: "George Azzopardi, PhD",
    role: "Professor",
    organization: "University of Groningen",
    location: "Groningen · Netherlands 🇳🇱",
    category: "Research",
    image: "/people/george-azzopardi.webp",
    featured: false,
    socials: {
      website: "https://www.rug.nl/staff/g.azzopardi",
      linkedin: "https://www.linkedin.com/in/georgeazzopardi/",
      researchgate: "https://www.researchgate.net/profile/George-Azzopardi",
      googleScholar:
        "https://scholar.google.com/citations?user=6QnooDkAAAAJ&hl=en",
      email: "g.azzopardi@rug.nl",
    },
  },
  {
    id: "olawande-daramola",
    name: "Olawande Daramola, PhD",
    role: "Professor",
    organization: "University of Pretoria",
    location: "Pretoria · South Africa 🇿🇦",
    category: "Research",
    image: "/people/olawande-daramola.webp",
    featured: false,
    socials: {
      website: "https://sites.google.com/site/wandesnet/home",
      linkedin: "https://www.linkedin.com/in/olawande-daramola-48b98223",
      researchgate: "https://www.researchgate.net/profile/Olawande-Daramola",
      googleScholar:
        "https://scholar.google.com/citations?user=94iu3hgAAAAJ&hl=en",
      email: "wande.daramola@up.ac.za",
    },
  },
  // Medicine
  {
    id: "diana-litmanovich",
    name: "Diana Litmanovich, MD",
    role: "Chief of Cardiothoracic Imaging",
    organization: "Beth Israel Deaconess Medical Center",
    location: "Boston · United States 🇺🇸",
    category: "Medicine",
    image: "/people/diana-litmanovich.webp",
    featured: false,
    socials: {
      website:
        "https://findadoc.bidmc.org/details/929/diana-litmanovich-diagnostic_radiology-boston-needham",
      linkedin: "https://www.linkedin.com/in/diana-litmanovich-55577276",
      researchgate: "https://www.researchgate.net/profile/Diana-Litmanovich",
      googleScholar:
        "https://scholar.google.com/citations?user=i3JdQAYAAAAJ&hl=en",
      email: "dlitmano@bidmc.harvard.edu",
    },
  },
  {
    id: "nikolay-vasilyev",
    name: "Nikolay Vasilyev, MD",
    role: "Head of Medical Affairs",
    organization: "Johnson & Johnson",
    location: "Denver · United States 🇺🇸",
    category: "Medicine",
    image: "/people/nikolay-vasilyev.webp",
    featured: false,
    socials: {
      linkedin: "https://www.linkedin.com/in/nikolayvasilyev/",
      researchgate: "https://www.researchgate.net/profile/Nikolay-Vasilyev-2",
      googleScholar:
        "https://scholar.google.com/citations?user=HnEl5nYAAAAJ&hl=en",
      email: "nikolay.v.vasilyev.md@gmail.com",
    },
  },
  {
    id: "maria-poca",
    name: "Maria Poca, MD, PhD",
    role: "Head of Neurosurgery",
    organization: "Vall d'Hebron Hospital",
    location: "Barcelona · Spain 🇪🇸",
    category: "Medicine",
    image: "/people/maria-poca.webp",
    featured: true,
    socials: {
      website:
        "https://hospital.vallhebron.com/en/professionals/maria-antonia-poca-pastor",
      researchgate: "https://www.researchgate.net/profile/Maria-Poca",
      orcid: "https://orcid.org/0000-0002-3831-0536",
      email: "pocama@neurotrauma.net",
    },
  },
  // Industry
  {
    id: "yuriy-gankin",
    name: "Yuriy Gankin, PhD",
    role: "Chief Scientific Officer",
    organization: "Quantori",
    location: "Cambridge · United States 🇺🇸",
    category: "Industry",
    image: "/people/yuriy-gankin.webp",
    featured: false,
    socials: {
      website: "https://quantori.com/about/yuriy-gankin",
      linkedin: "https://www.linkedin.com/in/yuriygankin/",
      googleScholar: "https://scholar.google.com/citations?user=0H_Ty8sAAAAJ",
      orcid: "https://orcid.org/0000-0003-0046-1037",
      email: "yuriy.gankin@quantori.com",
    },
  },
  {
    id: "efim-furman",
    name: "Efim Furman",
    role: "Chief Architect",
    organization: "Centaur Labs",
    location: "Boston · United States 🇺🇸",
    category: "Industry",
    image: "/people/efim-furman.webp",
    featured: true,
    socials: {
      linkedin: "https://www.linkedin.com/in/fima-furman-74133a",
      facebook: "https://www.facebook.com/efim.furman",
      email: "efimfurman@gmail.com",
    },
  },
  {
    id: "alex-proutski",
    name: "Alex Proutski, PhD",
    role: "Head of Data Science",
    organization: "Quantori",
    location: "The Hague · Netherlands 🇳🇱",
    category: "Industry",
    image: "/people/alex-proutski.webp",
    featured: true,
    socials: {
      linkedin: "https://www.linkedin.com/in/alexanderproutski",
      researchgate:
        "https://www.researchgate.net/scientific-contributions/Alex-Proutski-2210898853",
      email: "alexander.proutski@quantori.com",
    },
  },
  {
    id: "nicola-brandonisio",
    name: "Nicola Brandonisio, PhD",
    role: "Senior AI Architect",
    organization: "Huawei",
    location: "Nice · France 🇫🇷",
    category: "Industry",
    image: "/people/nicola-brandonisio.webp",
    featured: false,
    socials: {
      linkedin: "https://www.linkedin.com/in/nicola-brandonisio-b64788a/",
      researchgate:
        "https://www.researchgate.net/scientific-contributions/Nicola-Brandonisio-2243595869",
      googleScholar:
        "https://scholar.google.com/citations?user=YIS8FW0AAAAJ&hl=en",
      email: "nicola.brandonisio@huawei.com",
    },
  },
  // Pharma
  {
    id: "yury-popov",
    name: "Yury Popov, MD",
    role: "Associate Director",
    organization: "AstraZeneca",
    location: "Munich · Germany 🇩🇪",
    category: "Pharma",
    image: "/people/yury-popov.webp",
    featured: true,
    socials: {
      linkedin: "https://www.linkedin.com/in/yury-popov/",
      email: "yury.popov@astrazeneca.com",
    },
  },
  {
    id: "anton-kutikhin",
    name: "Anton Kutikhin, MD, PhD",
    role: "Head of Experimental Medicine",
    organization: "Kemerovo Cardiology Center",
    location: "Kemerovo · Russia 🇷🇺",
    category: "Pharma",
    image: "/people/anton-kutikhin.webp",
    featured: false,
    socials: {
      website: "https://loop.frontiersin.org/people/98953/overview",
      researchgate: "https://www.researchgate.net/profile/Anton-Kutikhin",
      googleScholar:
        "https://scholar.google.com/citations?user=Ni7zoiYAAAAJ&hl=en",
      email: "antonkutikhin@gmail.com",
    },
  },
];

const CATEGORY_ORDER = ["Research", "Medicine", "Industry", "Pharma"];

// Category first, then name, wherever an entry sits in the data above
const SORTED_REFERENCES = [...REFERENCES_DATA].sort(
  (a, b) =>
    CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) ||
    a.name.localeCompare(b.name, "en"),
);

const FILTER_OPTIONS = [
  { id: "featured", label: "Featured", icon: faStar },
  { id: "all", label: "All", icon: "" /* faLayerGroup */ },
  { id: "Research", label: "Research", icon: "" /* faFlask */ },
  { id: "Medicine", label: "Medicine", icon: "" /* faHeartPulse */ },
  { id: "Industry", label: "Industry", icon: "" /* faBriefcase */ },
  { id: "Pharma", label: "Pharma", icon: "" /* faCapsules */ },
];

export default function References() {
  return (
    <div className="min-h-screen pt-24">
      <div className="flex flex-col items-center pt-12 md:pt-24 gap-36 pb-48">
        {/* Header Section */}
        <section className="w-full max-w-7xl mx-auto px-6">
          <header className="mb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-strong mb-4">
              References
            </h1>
            <p className="text-muted mt-3 max-w-3xl mx-auto leading-relaxed">
              Collaborations with leading experts in machine learning, data
              science, and biomedicine have shaped my technical expertise and
              strategic perspective
            </p>
          </header>

          <FilteredGrid
            items={SORTED_REFERENCES}
            options={FILTER_OPTIONS}
            label="Filter references"
            layoutId="references-filter"
            gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            renderItem={(reference, index) => (
              <ReferenceCard reference={reference} priority={index === 0} />
            )}
            empty={
              <p className="text-center text-muted italic py-12">
                No references found for this category.
              </p>
            }
          />
        </section>
      </div>
    </div>
  );
}
