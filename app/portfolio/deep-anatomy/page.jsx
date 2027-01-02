import {
  faSearch,
  faBullseye,
  faCogs,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";
import AutoplayVideo from "@/components/AutoplayVideo";
import ImageLightbox from "@/components/ImageLightbox";
import { pageMetadata } from "@/lib/metadata";
import ProjectHeader from "@/components/project/ProjectHeader";
import Highlights from "@/components/project/Highlights";
import CoreTeam from "@/components/project/CoreTeam";
import Section from "@/components/project/Section";
import NextProject from "@/components/project/NextProject";

export const metadata = pageMetadata({
  title: "Deep Anatomy",
  description:
    "High-precision 3D organ segmentation via V-net architecture with dense skip connections, achieving up to 96% Dice score across 5 anatomical structures.",
  path: "/portfolio/deep-anatomy/",
  image: {
    url: "/portfolio/previews/deep-anatomy.jpg",
    alt: "Deep Anatomy - 3D organ segmentation",
  },
});

const HIGHLIGHTS_ITEMS = [
  {
    icon: faSearch,
    label: "Situation",
    text: "Cardiac surgeons at Boston Children's Hospital needed accurate 3D segmentation of anatomical structures from MRI and CT scans to guide minimally invasive procedures and improve preoperative planning.",
  },
  {
    icon: faBullseye,
    label: "Task",
    text: "Lead the development of a deep learning pipeline tailored for multi-organ anatomical segmentation across five clinical datasets.",
  },
  {
    icon: faCogs,
    label: "Action",
    text: "Designed a V-net model with dense skip connections, integrated Test-Time Augmentation, and optimized hyperparameters using a statistical selection algorithm.",
  },
  {
    icon: faChartLine,
    label: "Result",
    text: "Achieved state-of-the-art Dice scores (up to 0.96), outperforming 11 benchmark models in 3 out of 5 tasks, and enabling precise, automated anatomical analysis to support surgical decision-making.",
  },
];

const TEAM_MEMBERS = [
  {
    name: "Viacheslav Danilov",
    role: "Research Scientist",
    organization: "Tomsk Polytechnic University",
    location: "Tomsk · Russia 🇷🇺",
    photo: "/people/viacheslav-danilov.webp",
    links: {
      linkedin: "https://www.linkedin.com/in/viacheslav-danilov/",
      github: "https://github.com/ViacheslavDanilov",
      researchgate: "https://www.researchgate.net/profile/Viacheslav-Danilov-2",
      googleScholar:
        "https://scholar.google.com/citations?user=SJidGZkAAAAJ&hl=en",
      email: "viacheslav.v.danilov@gmail.com",
    },
  },
  {
    name: "Olga Gerget",
    role: "Professor",
    organization: "Tomsk Polytechnic University",
    location: "Tomsk · Russia 🇷🇺",
    photo: "/people/jane-doe.webp",
    links: {
      website: "https://ieeexplore.ieee.org/author/37086166435",
      researchgate: "https://www.researchgate.net/profile/Olga-Gerget",
      orcid: "https://orcid.org/0000-0002-6242-9502",
      email: "olgagerget@mail.ru",
    },
  },
  {
    name: "Nikolay Vasilyev",
    role: "Cardiac Surgeon",
    organization: "Boston Children's Hospital",
    location: "Boston · United States 🇺🇸",
    photo: "/people/nikolay-vasilyev.webp",
    links: {
      linkedin: "https://www.linkedin.com/in/nikolayvasilyev/",
      researchgate: "https://www.researchgate.net/profile/Nikolay-Vasilyev-2",
      googleScholar:
        "https://scholar.google.com/citations?user=HnEl5nYAAAAJ&hl=en",
      email: "nikolay.v.vasilyev.md@gmail.com",
    },
  },
  {
    name: "Maria Ledesma",
    role: "Professor",
    organization: "Technical University of Madrid",
    location: "Madrid · Spain 🇪🇸",
    photo: "/people/maria-ledesma.webp",
    links: {
      website: "https://ieeexplore.ieee.org/author/37327193600",
      linkedin: "https://www.linkedin.com/in/maria-j-ledesma-carbayo-440aa8275",
      googleScholar:
        "https://scholar.google.es/citations?user=jCcBex0AAAAJ&hl=en",
      orcid: "https://orcid.org/0000-0001-6846-3923",
      email: "mj.ledesma@upm.es",
    },
  },
];

const RESOURCES = [
  {
    label: "PhD Thesis",
    url: "/phd/phd-thesis.pdf",
  },
  {
    label: "PhD Summary",
    url: "/phd/phd-summary.pdf",
  },
];

const TECH_STACK = ["TensorFlow", "Keras", "Python", "scikit-learn", "OpenCV"];

export default function ProjectPage() {
  return (
    <div className="min-h-screen pt-24">
      <div className="w-full max-w-5xl mx-auto px-6 py-12 md:py-24">
        <ProjectHeader
          title="Deep Anatomy"
          subtitle="High-precision 3D organ segmentation via V-net architecture with dense skip connections"
          banner={{
            image: "/portfolio/previews/deep-anatomy.jpg",
            alt: "Deep Anatomy - High-precision 3D organ segmentation",
          }}
          client={{
            name: "Boston Children's Hospital",
            url: "https://www.childrenshospital.org/",
            location: "Boston · United States 🇺🇸",
          }}
          techStack={TECH_STACK}
          resources={RESOURCES}
        />

        <div className="space-y-16">
          <Highlights items={HIGHLIGHTS_ITEMS} />

          <CoreTeam members={TEAM_MEMBERS} />

          <Section title="Overview">
            <div className="prose prose-invert max-w-none">
              <p className="text-body leading-relaxed mb-4 text-justify">
                The goal of this project was to develop an advanced machine
                learning system capable of segmenting complex anatomical
                structures in 3D medical imagery to assist in diagnostic and
                surgical applications. Accurate segmentation of structures like
                the left atrium, pancreas, spleen, hippocampus, and liver is
                critical for planning minimally invasive procedures and enabling
                quantitative biomarker extraction.
              </p>
              <p className="text-body leading-relaxed text-justify">
                A novel V-net architecture was implemented, incorporating dense
                skip connections to address challenges in training deep models,
                especially the vanishing gradient problem. Trained and validated
                on datasets from globally recognized medical institutions, the
                model was compared with 11 entries of the{" "}
                <a
                  href="http://medicaldecathlon.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Medical Segmentation Decathlon
                </a>
                . On three organs, its Dice was higher than that of every entry,
                and on the other two it was within 4 points of the best. These
                results underline the model&apos;s robustness, generalization
                power, and real-world clinical applicability.
              </p>
            </div>
          </Section>

          <Section title="Data">
            <p className="text-body leading-relaxed mb-4 text-justify">
              The data consisted of five de-identified, reformatted datasets of
              labeled 3D medical images:
            </p>
            <ul className="space-y-2 text-body mb-6 text-justify">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Left Atrium:</strong> 20 MRI
                  scans from{" "}
                  <a
                    href="https://www.kcl.ac.uk/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    King&apos;s College London
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Pancreas:</strong> 281 CT
                  scans from{" "}
                  <a
                    href="https://www.mskcc.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    Memorial Sloan Kettering Cancer Center
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Spleen:</strong> 41 CT scans
                  from{" "}
                  <a
                    href="https://www.mskcc.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    Memorial Sloan Kettering Cancer Center
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Hippocampus:</strong> 260 MRI
                  scans from{" "}
                  <a
                    href="https://www.vumc.org/main/home"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    Vanderbilt University Medical Center
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Liver:</strong> 131 CT scans
                  from several clinical sites
                </span>
              </li>
            </ul>

            <p className="text-body leading-relaxed text-justify">
              All datasets were converted to{" "}
              <a
                href="https://nifti.nimh.nih.gov/background/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                NIfTI
              </a>{" "}
              format. The images were split into training, validation, and
              testing sets. Preprocessing included spatial normalization and
              augmentation strategies to enhance generalization, especially for
              smaller organs or low-contrast images.
            </p>
          </Section>

          <Section title="Methods">
            <p className="text-body leading-relaxed mb-4 text-justify">
              To address the challenges of organ segmentation in noisy 3D data,
              we developed V-net, a fully volumetric convolutional neural
              network based on the U-net architecture, enhanced for depth,
              gradient stability, and feature reuse. The V-net employs a
              symmetric encoder-decoder structure with dense skip-connections
              not only between matching levels but also within the encoder and
              decoder themselves. Each block includes convolutions, instance
              normalization, ELU activations, and dropout, improving feature
              preservation and convergence in deep layers (
              <a href="#figure-1" className="text-accent hover:underline">
                Figure 1
              </a>
              ).
            </p>

            {/* Figure 1: V-net Architecture */}
            <figure id="figure-1" className="mb-6 scroll-mt-24">
              <ImageLightbox
                src="/portfolio/deep-anatomy/dense-v-net.webp"
                alt="Dense V-Net architecture"
                width={2400}
                height={2139}
                maxWidth="2xl"
              />
              <figcaption className="text-center text-sm text-muted mt-3">
                <span className="text-body">Figure 1.</span> V-net architecture
                (Dense V-Net in the figures): five encoder blocks, a bottleneck,
                and five decoder blocks, joined by skip and dense connections.
                The example input is a catheter volume from SonoGuide.
              </figcaption>
            </figure>

            <p className="text-body leading-relaxed mb-4 text-justify">
              To further mitigate vanishing gradients and preserve low-level
              spatial cues, each block also receives the outputs of the earlier
              blocks, so early features reach deeper layers. This mechanism is
              shown in{" "}
              <a href="#figure-2" className="text-accent hover:underline">
                Figure 2
              </a>
              , which depicts our approach to dense feature transfer during both
              encoding and decoding.
            </p>

            {/* Figure 2: Feature Transfer Animation */}
            <figure id="figure-2" className="mb-6 scroll-mt-24">
              <div className="mx-auto w-full max-w-2xl rounded-xl overflow-hidden border border-line">
                <AutoplayVideo
                  aspectRatio="552 / 281"
                  poster="/portfolio/deep-anatomy/v-net-feature-transfer-poster.webp"
                  controls
                  aria-label="V-net Feature Transfer"
                  className="block w-full h-auto"
                >
                  <source
                    src="/portfolio/deep-anatomy/v-net-feature-transfer.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </AutoplayVideo>
              </div>
              <figcaption className="text-center text-sm text-muted mt-3">
                <span className="text-body">Figure 2.</span> Dense feature
                transfer mechanism: concatenation of earlier outputs during
                encoding and decoding.
              </figcaption>
            </figure>

            <ul className="space-y-4 text-body mb-6 text-justify">
              <li>
                <strong className="text-strong">Training Strategy:</strong>{" "}
                Training used a cyclical learning rate schedule and a variable
                batch size strategy based on the Fibonacci sequence,
                accelerating convergence while avoiding overfitting.
              </li>
              <li>
                <strong className="text-strong">Hyperparameter Tuning:</strong>{" "}
                We applied a t-test-based selection method to the catheter data
                of SonoGuide. It tried 69 configurations, where a grid search
                would need about 248 million, and the organs use the same
                settings.
              </li>
              <li>
                <strong className="text-strong">Test-Time Augmentation:</strong>{" "}
                At inference, test-time augmentation was used to enhance
                segmentation stability, averaging predictions over several
                transformed versions of each input.
              </li>
            </ul>
          </Section>

          <Section title="Results">
            <p className="text-body leading-relaxed mb-4 text-justify">
              The proposed V-net model with Test-Time Augmentation (TTA)
              demonstrated consistently high segmentation performance across a
              variety of anatomical structures and imaging modalities, as
              measured by the Dice Similarity Coefficient (DSC). Notably, the
              model was comparable to the best entries of the{" "}
              <a
                href="http://medicaldecathlon.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Medical Segmentation Decathlon
              </a>{" "}
              challenge.
            </p>

            <p className="text-body leading-relaxed mb-4 text-justify">
              Quantitative performance metrics on the test datasets were as
              follows:
            </p>

            <ul className="space-y-2 text-body mb-6">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Liver:</strong>{" "}
                  <span className="font-semibold">95.9 ± 1.0%</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Hippocampus:</strong>{" "}
                  <span className="font-semibold">94.9 ± 1.5%</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Spleen:</strong>{" "}
                  <span className="font-semibold">93.6 ± 1.6%</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Left Atrium:</strong>{" "}
                  <span className="font-semibold">92.2 ± 2.7%</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  <strong className="text-strong">Pancreas:</strong>{" "}
                  <span className="font-semibold">82.9 ± 5.8%</span>
                </span>
              </li>
            </ul>

            <p className="text-body leading-relaxed mb-6 text-justify">
              These results are particularly remarkable considering the
              complexity and variability in organ morphology, as well as the
              different imaging modalities (MRI for brain and cardiac
              structures, CT for abdominal structures). One case of each organ
              is shown in{" "}
              <a href="#figure-3" className="text-accent hover:underline">
                Figure 3
              </a>
              .
            </p>

            {/* Figure 3: Organ Segmentation */}
            <figure id="figure-3" className="mb-8 scroll-mt-24">
              <ImageLightbox
                src="/portfolio/deep-anatomy/organ-segmentation-samples.webp"
                alt="Segmentation of the left atrium, pancreas, spleen, hippocampus, and liver"
                width={2400}
                height={1960}
                maxWidth="3xl"
              />
              <figcaption className="text-center text-sm text-muted mt-3">
                <span className="text-body">Figure 3.</span> One case of each
                organ: the ground truth on the scan, and its comparison with the
                Dense V-Net prediction. The Dice under each name belongs to that
                case, without TTA.
              </figcaption>
            </figure>

            <p className="text-body leading-relaxed text-justify">
              Even in anatomically challenging cases, such as the pancreas with
              its irregular shape and low-contrast boundaries, the model
              achieved strong performance, particularly benefiting from TTA,
              which improved both accuracy and stability.
            </p>
          </Section>

          <Section title="Conclusion">
            <p className="text-body leading-relaxed mb-4 text-justify">
              This project showcases the successful deployment of a robust,
              scalable, and highly accurate deep learning system for 3D
              anatomical segmentation. By leveraging architectural and
              algorithmic innovations (dense skip connections, custom loss
              functions, and augmentation techniques), the model was comparable
              to the best entries of the Decathlon. Its adaptability across
              imaging modalities and organ systems suggests broad utility in
              clinical diagnostics and surgical planning.
            </p>
            <p className="text-body leading-relaxed text-justify">
              Future work could include real-time inference capabilities,
              integration into surgical navigation platforms, and expansion to
              other anatomical structures or multimodal datasets.
            </p>
          </Section>

          <NextProject id="deep-anatomy" />
        </div>
      </div>
      <div className="pb-24" />
    </div>
  );
}
