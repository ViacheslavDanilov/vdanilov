import React from "react";
import Image from "next/image";
import AutoplayVideo from "@/components/AutoplayVideo";
import { PEER_REVIEWED } from "@/lib/publications";
import DepthFlipText from "@/components/ui/depth-flip-text";
import { LiquidButtonLink } from "@/components/ui/liquid-button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLinkedin,
  faGithub,
  faGoogleScholar,
  faOrcid,
  faResearchgate,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faFileArrowDown } from "@fortawesome/free-solid-svg-icons";

const EMAIL = "viacheslav.v.danilov@gmail.com";
const CV_URL =
  "https://drive.google.com/file/d/1viI3o1RBDoreQcbCwe5zc2NTWpxU7ouk/view";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: faLinkedin,
    href: "https://www.linkedin.com/in/viacheslav-danilov/",
  },
  {
    name: "GitHub",
    icon: faGithub,
    href: "https://github.com/ViacheslavDanilov",
  },
  {
    name: "ResearchGate",
    icon: faResearchgate,
    href: "https://www.researchgate.net/profile/Viacheslav-Danilov-2",
  },
  {
    name: "Google Scholar",
    icon: faGoogleScholar,
    href: "https://scholar.google.com/citations?user=SJidGZkAAAAJ&hl=en",
  },
  {
    name: "ORCID",
    icon: faOrcid,
    href: "https://orcid.org/0000-0002-1413-1381",
  },
  {
    name: "Email",
    icon: faEnvelope,
    href: `mailto:${EMAIL}`,
  },
];

const roles = ["Tech Lead", "Engineering Manager", "Research Scientist"];

const Hero = () => {
  return (
    <section
      id="hero"
      className="w-full max-w-7xl mx-auto px-6 pb-12 overflow-x-clip lg:py-12 lg:min-h-[min(calc(100svh-6rem),66rem)] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="flex flex-col items-center gap-6 lg:grid lg:grid-cols-[auto_minmax(0,36rem)] lg:justify-center lg:gap-16">
        <div className="contents lg:flex lg:flex-col lg:items-center lg:gap-8">
          <div className="order-1 lg:order-none relative size-64 md:size-96 rounded-full overflow-hidden border-4 border-accent/20 shadow-2xl light:shadow-none bg-page">
            <Image
              src="/hero/hero-poster.webp"
              alt="Viacheslav Danilov portrait"
              fill
              sizes="(min-width: 768px) 384px, 256px"
              priority
              className="object-cover brightness-175"
            />
            <AutoplayVideo className="relative w-full h-full object-cover brightness-150">
              <source src="/hero/hero-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </AutoplayVideo>
          </div>
          <div className="order-2 lg:order-none flex flex-wrap items-center justify-center gap-8">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={
                  social.href.startsWith("mailto:") ? undefined : "_blank"
                }
                rel={
                  social.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={social.name}
                title={social.name}
                className="p-3 -m-3 rounded-full text-muted transition-all duration-300 transform motion-safe:hover:scale-110 hover:text-strong focus-visible:outline-2 focus-visible:outline-focus"
                style={{ display: "inline-block" }}
              >
                <FontAwesomeIcon
                  icon={social.icon}
                  className="w-5 h-5"
                  style={{
                    width: "1.25rem",
                    height: "1.25rem",
                    display: "block",
                  }}
                />
              </a>
            ))}
          </div>
        </div>

        {/* Below lg the icons follow the video and the buttons come before the paragraph, so the buttons show on the first screen */}
        <div className="contents lg:flex lg:flex-col lg:gap-8">
          <div className="space-y-5 lg:space-y-6 text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl text-balance font-semibold leading-[1.1] text-strong tracking-tight">
              Viacheslav Danilov, PhD
            </h1>
            <DepthFlipText
              phrases={roles}
              className="text-lg md:text-xl leading-none text-body"
            />
          </div>

          <p className="order-4 lg:order-none -my-0.5 max-w-2xl text-body text-base xl:text-lg leading-relaxed text-justify hyphens-auto text-pretty">
            <strong className="font-semibold text-strong">
              Lead AI/ML Engineer
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-strong">
              Senior Research Scientist
            </strong>{" "}
            with a PhD in Computer Science and over 10 years in academia and
            industry. I take machine learning from first experiment to
            production: medical signal and image analysis, computer vision, time
            series, and LLM and RAG systems. I led teams of developers and
            researchers, supervised PhD students and postdocs, and published{" "}
            {PEER_REVIEWED} peer-reviewed papers.
          </p>

          <div className="order-3 lg:order-none flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <LiquidButtonLink
              href={CV_URL}
              target="_blank"
              className="px-3 sm:px-8 bg-accent/15 border-accent/40"
              hoverClassName="bg-accent/10"
              textClassName="flex items-center gap-2 text-sm"
            >
              <span className="hidden sm:inline-flex">
                <FontAwesomeIcon icon={faFileArrowDown} className="w-4 h-4" />
              </span>
              Download CV
              <span className="sr-only">(5 pages)</span>
            </LiquidButtonLink>
            <LiquidButtonLink
              href={`mailto:${EMAIL}`}
              ariaLabel="Contact me"
              className="px-3 sm:px-8"
              textClassName="flex items-center gap-2 text-sm"
            >
              <span className="hidden sm:inline-flex">
                <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" />
              </span>
              Contact me
            </LiquidButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
