import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { LiveProjectButton } from '../components/Buttons';
import FadeIn from '../components/FadeIn';

interface Project {
  number: string;
  category: string;
  name: string;
  images: [string, string, string];
  href?: string;
}

const projects: Project[] = [
  {
    number: '01',
    category: 'Client',
    name: 'Nextlevel Studio',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    ],
  },
  {
    number: '02',
    category: 'Personal',
    name: 'Aura Brand Identity',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    ],
  },
  {
    number: '03',
    category: 'Client',
    name: 'Solaris Digital',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    ],
  },
];

function ProjectCard({
  project,
  index,
  totalCards,
}: {
  project: Project;
  index: number;
  totalCards: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 0.7], [1, targetScale]);

  return (
    <div ref={containerRef} className="relative h-[85vh] min-h-[670px]">
      <motion.article
        className="sticky border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 text-[#D7E2EA] sm:p-6 md:p-8"
        style={{
          top: `calc(6rem + ${index * 28}px)`,
          scale,
          borderRadius: 'clamp(40px, 4vw, 60px)',
          transformOrigin: 'top center',
        }}
      >
        <header className="mb-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-4 sm:mb-7 sm:grid-cols-[auto_1fr_auto] sm:items-end md:gap-x-8">
          <span className="row-span-2 text-[clamp(3rem,10vw,140px)] font-black leading-[0.75] tracking-tight">
            {project.number}
          </span>
          <div className="self-end">
            <p className="text-xs font-light uppercase tracking-[0.2em] opacity-60 sm:text-sm">
              {project.category}
            </p>
            <h3 className="mt-1 text-[clamp(1.35rem,3vw,3.2rem)] font-medium uppercase leading-none tracking-tight">
              {project.name}
            </h3>
          </div>
          <div className="col-span-2 justify-self-start sm:col-span-1 sm:justify-self-end">
            <LiveProjectButton href={project.href} />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-[40%_60%]">
          <div className="grid gap-3">
            <img
              src={project.images[0]}
              alt={`${project.name} detail one`}
              loading="lazy"
              className="h-[clamp(130px,16vw,230px)] w-full object-cover"
              style={{ borderRadius: 'clamp(30px, 4vw, 60px)' }}
            />
            <img
              src={project.images[1]}
              alt={`${project.name} detail two`}
              loading="lazy"
              className="h-[clamp(160px,22vw,340px)] w-full object-cover"
              style={{ borderRadius: 'clamp(30px, 4vw, 60px)' }}
            />
          </div>
          <img
            src={project.images[2]}
            alt={`${project.name} main artwork`}
            loading="lazy"
            className="h-[clamp(300px,39vw,585px)] w-full object-cover"
            style={{ borderRadius: 'clamp(30px, 4vw, 60px)' }}
          />
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pb-32 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn y={40}>
        <h2 className="hero-heading mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">
          Project
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-[1500px]">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={projects.length}
          />
        ))}
      </div>
    </section>
  );
}
