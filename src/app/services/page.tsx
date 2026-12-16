import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Reveal } from "@/components/motion/Reveal";
import { SiteFrame } from "@/components/layout/SiteFrame";
import {
  ArrowLeft,
  ArrowUpRight,
  Blocks,
  Compass,
  LayoutDashboard,
  RefreshCw,
  Workflow,
  Globe2,
  BriefcaseBusiness,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Web Development, SEO & Custom Software | Gulfport, MS",

  description:
    "MES Solutions builds and optimizes business websites, improves SEO and AI search visibility, and develops custom software for businesses in Gulfport, the Mississippi Gulf Coast, and beyond.",

  alternates: {
    canonical: "/services",
  },

  openGraph: {
    title: "Web Development, SEO & Custom Software | MES Solutions",
    description:
      "Business websites, SEO and AI search optimization, custom software, and workflow solutions built around your business.",
    url: "/services",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Web Development, SEO & Custom Software | MES Solutions",
    description:
      "Website development, search optimization, and custom business software designed to help businesses grow.",
  },
};

const servicePaths = [
  {
    number: "01",
    icon: Compass,
    title: "Find the right direction",
    description:
      "Make informed technology decisions before committing time, money, and resources. MES helps you understand business challenges, evaluate existing systems, and develop a practical roadmap aligned with your operational goals.",
    services: [
      "Business & technology assessments",
      "Business process analysis",
      "Technology strategy & consulting",
      "Requirements gathering",
      "Software selection & planning",
      "Technical project management",
    ],
  },
  {
    number: "02",
    icon: RefreshCw,
    title: "Improve what exists",
    description:
      "Your existing technology should support your business, not slow it down. MES identifies inefficiencies, simplifies workflows, connects systems, and improves digital performance without unnecessary rebuilding.",
    services: [
      "Business systems analysis",
      "Workflow optimization & automation",
      "Systems integration",
      "Software modernization",
      "Website performance & accessibility",
      "SEO & AI search visibility",
    ],
  },
  {
    number: "03",
    icon: Blocks,
    title: "Build something new",
    description:
      "Turn business needs into practical technology solutions. From selecting and implementing software to developing custom applications and websites, MES delivers solutions designed around the way your business operates.",
    services: [
      "Software implementation & consulting",
      "Custom software development",
      "CRM & business management systems",
      "Internal business tools",
      "Client & employee portals",
      "Professional website development",
    ],
  },
];

const serviceTypes = [
  {
    icon: Compass,
    title: "Business & technology consulting",
    description:
      "Make informed technology decisions with a clear understanding of your business goals, existing systems, operational challenges, and opportunities for improvement.",
  },
  {
    icon: Workflow,
    title: "Business process & systems analysis",
    description:
      "Identify bottlenecks, disconnected systems, and inefficient workflows. Translate business needs into clear requirements and practical recommendations.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Technical project management",
    description:
      "Keep technology initiatives organized and moving forward through project planning, stakeholder communication, requirements management, and implementation oversight.",
  },
  {
    icon: Blocks,
    title: "Software implementation",
    description:
      "Evaluate, select, configure, and implement software that supports your operations. Help your team transition from existing processes to more effective business systems.",
  },
  {
    icon: RefreshCw,
    title: "Automation & systems integration",
    description:
      "Reduce repetitive work, improve information flow, and connect existing business tools through practical automation and systems integration.",
  },
  {
    icon: LayoutDashboard,
    title: "Custom business software",
    description:
      "Replace disconnected spreadsheets and inefficient tools with purpose-built applications, CRM systems, management platforms, and internal business software.",
    caseStudy: {
      label: "See ConstructFlow",
      href: "/work/constructflow",
    },
  },
  {
    icon: Globe2,
    title: "Professional website development",
    description:
      "Build responsive, accessible, search-friendly websites designed to communicate your value, establish credibility, and support business growth.",
    caseStudy: {
      label: "See Elite Ball Co.",
      href: "/work/elite-ball-co",
    },
  },
  {
    icon: Wrench,
    title: "Digital optimization & visibility",
    description:
      "Improve website performance, accessibility, technical SEO, and visibility across traditional search engines and AI-powered discovery platforms.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Client & employee portals",
    description:
      "Create organized digital environments where customers, employees, and teams can access information, manage activity, and collaborate more effectively.",
    caseStudy: {
      label: "See Compass CRM",
      href: "/work/compass-crm",
    },
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    text: "Understand your business objectives, operational challenges, existing technology, and the people who depend on it.",
  },
  {
    number: "02",
    title: "Assess",
    text: "Evaluate business processes, existing systems, requirements, and opportunities for meaningful improvement.",
  },
  {
    number: "03",
    title: "Plan",
    text: "Define priorities, recommend the right solutions, establish requirements, and create a practical implementation roadmap.",
  },
  {
    number: "04",
    title: "Implement",
    text: "Manage and execute the agreed solution through software configuration, integration, development, and collaborative project delivery.",
  },
  {
    number: "05",
    title: "Optimize",
    text: "Evaluate results, support adoption, identify improvements, and ensure technology continues to serve your business goals.",
  },
];

const technologyPartnerships = [
  {
    number: "01",
    icon: Compass,
    title: "Technology Advisor",
    description:
      "Professional technology guidance for businesses that need clarity, informed decisions, and a practical direction without a full-time technical resource.",
    services: [
      "Technology strategy & guidance",
      "Software evaluation",
      "Investment prioritization",
      "Periodic strategy consultations",
    ],
  },
  {
    number: "02",
    icon: Workflow,
    title: "Business Technology Partner",
    description:
      "Ongoing support for growing businesses that need to improve systems, streamline operations, and implement technology more effectively.",
    services: [
      "Business systems improvement",
      "Workflow optimization",
      "Implementation support",
      "Technology project planning",
    ],
  },
  {
    number: "03",
    icon: BriefcaseBusiness,
    title: "Fractional Technology Management",
    description:
      "Flexible technology leadership for organizations that need strategic direction, project oversight, and accountability without the overhead of a full-time technology manager.",
    services: [
      "Technology project oversight",
      "Vendor & stakeholder coordination",
      "Strategic technology roadmaps",
      "Progress & performance reporting",
    ],
  },
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.mes-solutions.dev/services#service",

  name: "MES Solutions | Website & Software Development Services",

  serviceType: [
    "Business Website Development",
    "Website Optimization",
    "Technical SEO",
    "AI Search Optimization",
    "Custom Business Software Development",
    "Client and Team Portals",
    "Workflow Automation",
    "Software Planning and Consulting",
  ],

  provider: {
    "@type": "Organization",
    "@id": "https://www.mes-solutions.dev/#organization",
    name: "MES Solutions",
    url: "https://www.mes-solutions.dev",
  },

  areaServed: [
    {
      "@type": "City",
      name: "Gulfport",
    },
    {
      "@type": "AdministrativeArea",
      name: "Mississippi Gulf Coast",
    },
    {
      "@type": "Country",
      name: "United States",
    },
  ],

  description:
    "MES Solutions provides business website development, website optimization, technical SEO, AI search visibility improvements, custom software, CRM systems, workflow automation, and business technology consulting.",

  url: "https://www.mes-solutions.dev/services",
};

export default function ServicesPage() {
  return (
    <SiteFrame>
      <Script
        id="services-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema),
        }}
      />
      <main className="min-h-screen bg-[#070b12] pt-20 text-white">
        {/* HERO */}
        <section className="mes-section">
          <div className="mes-container">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back home
            </Link>

            <div className="mt-12 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20">
              <div>
                <p className="mes-eyebrow">
                  <span className="mes-accent-dot" />
                  Services
                </p>

                <h1 className="mt-6 max-w-[12ch] text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.075em]">
                  Business first.
                  <br />
                  <span className="mes-accent-text">
                    Technology with purpose.
                  </span>
                </h1>
              </div>

              <div className="max-w-xl lg:justify-self-end">
                <p className="text-lg leading-8 text-white/65">
                  MES Solutions bridges the gap between business needs and
                  technology. We help organizations understand challenges,
                  improve operations, select the right systems, and manage
                  technology projects from initial planning through
                  implementation.
                </p>

                <p className="mt-5 text-lg leading-8 text-white/65">
                  Whether you need strategic guidance, better business
                  processes, custom software, or a stronger digital presence, we
                  start with what makes sense for your business.
                </p>

                <Link
                  href="/#contact"
                  className="mes-button mes-button-primary group mt-8 inline-flex"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* THREE PATHS */}
        <section className="mes-section border-t border-white/[0.08]">
          <div className="mes-container">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
              <div>
                <p className="mes-eyebrow">
                  <span className="mes-accent-dot" />
                  Where do we begin?
                </p>

                <h2 className="mt-6 max-w-[10ch] text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
                  Start with the situation, not the software.
                </h2>
              </div>

              <p className="max-w-xl text-base leading-8 text-white/60 lg:pt-2">
                Technology decisions should begin with business objectives, not
                predetermined solutions. Whether you need clearer direction,
                more efficient operations, or new technology, MES helps you
                determine the right approach before committing resources.
              </p>
            </div>

            <div className="mt-16 grid border-t border-white/[0.08] lg:mt-24">
              {servicePaths.map((path, index) => {
                const Icon = path.icon;

                return (
                  <Reveal key={path.number} delay={index * 90} direction="up">
                    <article className="grid gap-8 border-b border-white/[0.08] py-12 lg:grid-cols-[5rem_0.8fr_1.2fr] lg:gap-12 lg:py-16">
                      <div className="flex items-start gap-4 lg:block">
                        <span className="font-mono text-xs text-blue-300/75">
                          {path.number}
                        </span>

                        <div className="mt-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] text-white/50 lg:mt-6">
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>

                      <div>
                        <h3 className="max-w-[12ch] text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">
                          {path.title}
                        </h3>

                        <p className="mt-5 max-w-lg text-base leading-8 text-white/46">
                          {path.description}
                        </p>
                      </div>

                      <div className="grid gap-0 border-t border-white/[0.08] sm:grid-cols-2 lg:border-t-0">
                        {path.services.map((service) => (
                          <div
                            key={service}
                            className="border-b border-white/[0.08] py-4 text-sm text-white/55 sm:px-4 lg:first:pt-0"
                          >
                            {service}
                          </div>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* BUSINESS & TECHNOLOGY ASSESSMENT */}
        <section
          id="assessment"
          className="mes-section relative overflow-hidden border-t border-white/[0.08]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-blue-500/[0.06] blur-[150px]"
          />

          <div className="mes-container relative">
            <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
              <Reveal direction="up">
                <div>
                  <p className="mes-eyebrow">
                    <span className="mes-accent-dot" />
                    Start with clarity
                  </p>

                  <h2 className="mt-6 max-w-[13ch] text-[clamp(2.75rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.065em]">
                    Know what your business needs.
                  </h2>

                  <p className="mt-7 text-base leading-8 text-white/65">
                    Not every business challenge requires new software.
                    Sometimes the greatest opportunity is improving a process,
                    connecting existing systems, or making better use of the
                    technology you already have.
                  </p>

                  <p className="mt-5 text-base leading-8 text-white/65">
                    Our Business &amp; Technology Assessment identifies
                    opportunities for improvement and provides a practical
                    roadmap for moving forward.
                  </p>

                  <Link
                    href="/#contact"
                    className="mes-button mes-button-primary group mt-8 inline-flex"
                  >
                    Schedule a discovery conversation
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </Reveal>

              <div>
                <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                  What we evaluate
                </p>

                <div className="border-t border-white/10">
                  {[
                    {
                      title: "Business operations",
                      description:
                        "Identify inefficiencies and operational challenges.",
                    },
                    {
                      title: "Existing technology",
                      description:
                        "Evaluate whether your current tools support your goals.",
                    },
                    {
                      title: "Workflows & automation",
                      description:
                        "Find opportunities to reduce unnecessary manual work.",
                    },
                    {
                      title: "Software & systems",
                      description:
                        "Identify gaps, integration needs, and improvement opportunities.",
                    },
                    {
                      title: "Digital presence",
                      description:
                        "Evaluate visibility, performance, and customer experience.",
                    },
                    {
                      title: "Technology roadmap",
                      description:
                        "Prioritize recommendations and future investments.",
                    },
                  ].map((item, index) => (
                    <Reveal key={item.title} direction="up" delay={index * 70}>
                      <div className="grid grid-cols-[2rem_1fr] gap-4 border-b border-white/10 py-5">
                        <span className="font-mono text-xs text-blue-300/75">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            {item.title}
                          </h3>

                          <p className="mt-2 text-sm leading-7 text-white/60">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE BUSINESS & TECHNOLOGY SERVICES */}
        <section className="mes-section relative overflow-hidden border-t border-white/[0.08] bg-[#252A30]/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-blue-500/[0.04] blur-[150px]"
          />

          <div className="mes-container relative">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              <div>
                <p className="mes-eyebrow">
                  <span className="mes-accent-dot" />
                  Our capabilities
                </p>

                <h2 className="mt-6 max-w-[12ch] text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
                  Expertise beyond development.
                </h2>
              </div>

              <p className="max-w-xl text-base leading-8 text-white/65 lg:pt-2">
                From identifying the problem to implementing the solution, MES
                combines business experience, technical expertise, and project
                leadership to help organizations make better technology
                decisions and achieve meaningful results.
              </p>
            </div>

            <div className="mt-16 grid border-t border-white/[0.08] sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
              {serviceTypes.map((service, index) => {
                const Icon = service.icon;

                return (
                  <Reveal
                    key={service.title}
                    delay={(index % 3) * 80}
                    direction="up"
                    className="h-full"
                  >
                    <article
                      className={[
                        "group h-full border-b border-white/[0.08] px-0 py-10 sm:px-8 lg:min-h-[20rem] lg:border-r lg:px-10 lg:py-12",
                        index % 3 === 0 ? "lg:pl-0" : "",
                        (index + 1) % 3 === 0 ? "lg:border-r-0 lg:pr-0" : "",
                      ].join(" ")}
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] text-white/45 transition-all duration-300 group-hover:border-blue-400/35 group-hover:bg-blue-500/10 group-hover:text-blue-300">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="mt-8 text-2xl font-semibold tracking-[-0.04em] text-white/80 transition-colors group-hover:text-white">
                        {service.title}
                      </h3>

                      <p className="mt-5 max-w-sm text-sm leading-7 text-white/43 sm:text-base sm:leading-8">
                        {service.description}
                      </p>

                      {service.caseStudy && (
                        <Link
                          href={service.caseStudy.href}
                          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/55 transition-colors hover:text-white"
                        >
                          {service.caseStudy.label}
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="mes-section border-t border-white/[0.08]">
          <div className="mes-container">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
              <div>
                <p className="mes-eyebrow">
                  <span className="mes-accent-dot" />
                  How the work moves
                </p>

                <h2 className="mt-6 max-w-[10ch] text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
                  Clear direction at every stage.
                </h2>
              </div>

              <p className="max-w-xl text-base leading-8 text-white/65 lg:pt-2">
                Every engagement begins with understanding your business. Our
                collaborative approach connects business requirements,
                technology decisions, and implementation through clear
                communication and accountability at every stage.
              </p>
            </div>

            <div className="mt-16 grid border-t border-white/[0.08] lg:mt-24 lg:grid-cols-5">
              {process.map((step, index) => (
                <Reveal
                  key={step.number}
                  delay={index * 85}
                  direction="up"
                  className="h-full"
                >
                  <article
                    key={step.number}
                    className={[
                      "border-b border-white/[0.08] py-10 lg:min-h-[20rem] lg:border-b-0 lg:px-5 lg:py-12 xl:px-8",
                      index === 0
                        ? "lg:pl-0"
                        : "lg:border-l lg:border-white/[0.08]",
                      index === process.length - 1 ? "lg:pr-0" : "",
                    ].join(" ")}
                  >
                    <span className="font-mono text-xs text-blue-300/70">
                      {step.number}
                    </span>

                    <h3 className="mt-8 text-2xl font-semibold tracking-[-0.045em] text-white/80 xl:text-3xl">
                      {step.title}
                    </h3>

                    <p className="mt-5 text-sm leading-7 text-white/44 sm:text-base sm:leading-8">
                      {step.text}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FIT */}
        <section className="mes-section relative overflow-hidden border-t border-white/[0.08] bg-[#252A30]/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-20 h-[32rem] w-[32rem] rounded-full bg-blue-500/[0.04] blur-[150px]"
          />

          <div className="mes-container relative">
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/65">
                  A good fit
                </p>

                <h2 className="mt-5 max-w-[12ch] text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                  The right technology is only part of the solution.
                </h2>

                <p className="mt-7 max-w-md text-base leading-8 text-white/65">
                  Technology is more accessible than ever. But choosing the
                  right tools, connecting systems, managing implementation, and
                  ensuring they deliver business value still requires experience
                  and direction.
                </p>

                <p className="mt-5 max-w-md text-base leading-8 text-white/65">
                  MES combines business leadership, technical expertise, and
                  practical problem-solving to help organizations make better
                  decisions and implement technology with purpose.
                </p>
              </div>

              <div className="grid gap-0 border-t border-white/[0.08]">
                {[
                  "You need technology guidance but aren't sure where to begin.",
                  "Your business has outgrown spreadsheets, disconnected systems, or manual processes.",
                  "You're investing in software but need help evaluating options or managing implementation.",
                  "You've experimented with AI tools but need help creating reliable, maintainable business solutions.",
                  "Your website isn't delivering the visibility, performance, or customer engagement you need.",
                  "You need ongoing technology leadership without hiring a full-time technical manager.",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/[0.08] py-6"
                  >
                    <span className="font-mono text-xs text-blue-300/65">
                      0{index + 1}
                    </span>

                    <p className="max-w-2xl text-base leading-8 text-white/65">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECHNOLOGY PARTNERSHIPS */}
        <section
          id="technology-partnerships"
          className="mes-section relative overflow-hidden border-t border-white/[0.08]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-blue-500/[0.05] blur-[150px]"
          />

          <div className="mes-container relative">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
              <div>
                <p className="mes-eyebrow">
                  <span className="mes-accent-dot" />
                  Beyond the project
                </p>

                <h2 className="mt-6 max-w-[14ch] text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
                  Technology leadership.
                  <span className="mes-accent-text">
                    {" "}
                    Without the full-time overhead.
                  </span>
                </h2>
              </div>

              <div className="max-w-xl lg:pt-2">
                <p className="text-base leading-8 text-white/65">
                  Your business continues to evolve long after a project is
                  complete. Your technology should evolve with it.
                </p>

                <p className="mt-5 text-base leading-8 text-white/65">
                  MES provides ongoing technology consulting, systems
                  improvement, project oversight, and implementation support
                  tailored to the needs of your organization.
                </p>
              </div>
            </div>

            <div className="mt-16 grid gap-5 lg:mt-24 lg:grid-cols-3">
              {technologyPartnerships.map((partnership, index) => {
                const Icon = partnership.icon;

                return (
                  <Reveal
                    key={partnership.number}
                    direction="up"
                    delay={index * 90}
                    className="h-full"
                  >
                    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-8 transition-all duration-300 hover:border-blue-400/30 hover:bg-white/[0.04]">
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-blue-500/[0.06] text-blue-300">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </div>

                        <span className="font-mono text-xs text-blue-300/70">
                          {partnership.number}
                        </span>
                      </div>

                      <h3 className="mt-8 text-3xl font-semibold tracking-[-0.045em] text-white">
                        {partnership.title}
                      </h3>

                      <p className="mt-5 text-base leading-8 text-white/65">
                        {partnership.description}
                      </p>

                      <ul className="mt-8 flex-1 border-t border-white/10">
                        {partnership.services.map((service) => (
                          <li
                            key={service}
                            className="flex items-start gap-3 border-b border-white/[0.08] py-4 text-sm leading-6 text-white/65"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                            />

                            {service}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href="/#contact"
                        className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
                      >
                        Explore this partnership
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-7 text-white/60">
              Every partnership is structured around your business objectives,
              technology requirements, and level of support.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden border-t border-white/[0.08] py-20 sm:py-28 lg:py-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-blue-500/[0.04] blur-[150px]"
          />

          <div className="mes-container relative">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
              <div>
                <p className="mes-eyebrow">
                  <span className="mes-accent-dot" />
                  Let's get started
                </p>

                <h2 className="mt-6 max-w-[12ch] text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.065em] text-white">
                  What could work better for your business?
                </h2>
              </div>

              <p className="max-w-lg text-base leading-8 text-white/55 lg:pb-2">
                Whether you're starting from an idea or improving something
                you've already built, the first step is understanding what you
                want to accomplish.
              </p>
            </div>

            {/* TWO CONTACT PATHS */}
            <div className="mt-14 grid gap-5 border-t border-white/10 pt-10 lg:mt-20 lg:grid-cols-2">
              {/* NEW PROJECT */}
              <div className="group flex flex-col rounded-2xl border border-white/[0.09] bg-white/[0.025] p-8 transition-colors duration-300 hover:border-blue-400/25 hover:bg-white/[0.04] sm:p-10">
                <span className="font-mono text-xs text-blue-300/70">
                  01 / NEW PROJECT
                </span>

                <h3 className="mt-7 text-3xl font-semibold tracking-[-0.045em] text-white">
                  Build something new.
                </h3>

                <p className="mt-5 max-w-md flex-1 text-base leading-8 text-white/50">
                  Need a professional website, custom software, or a better way
                  to manage your business? Let's explore what makes sense.
                </p>

                <Link
                  href="/#contact"
                  className="mt-9 inline-flex w-fit items-center gap-3 border-b border-white/20 pb-2 text-sm font-semibold text-white transition-colors hover:border-blue-400/50 hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
                >
                  Discuss a new project
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              {/* EXISTING WEBSITE OR SOFTWARE */}
              <div className="group flex flex-col rounded-2xl border border-white/[0.09] bg-white/[0.025] p-8 transition-colors duration-300 hover:border-blue-400/25 hover:bg-white/[0.04] sm:p-10">
                <span className="font-mono text-xs text-blue-300/70">
                  02 / EXISTING SYSTEM
                </span>

                <h3 className="mt-7 text-3xl font-semibold tracking-[-0.045em] text-white">
                  Improve what exists.
                </h3>

                <p className="mt-5 max-w-md flex-1 text-base leading-8 text-white/50">
                  Have a website that isn't attracting customers, software
                  that's difficult to use, or a process that's slowing your team
                  down? Let's identify what can improve.
                </p>

                <Link
                  href="/#contact"
                  className="mt-9 inline-flex w-fit items-center gap-3 border-b border-white/20 pb-2 text-sm font-semibold text-white transition-colors hover:border-blue-400/50 hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
                >
                  Discuss improvements
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>

            <p className="mt-10 text-center text-sm leading-7 text-white/40">
              Not sure which direction fits? That's okay. We can figure it out
              together.
            </p>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
