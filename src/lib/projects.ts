export type ProjectSummary = {
  name: string;
  category: string;
  heading: string;
  summary: string;
  href: string;
  image?: string;
  imageAlt?: string;
};

export const compassProject: ProjectSummary = {
  name: "Compass CRM",
  category: "Recruiting systems · Client project",
  heading: "Bring recruiting workflows into one place.",
  summary: "A custom CRM organized around candidates, job orders, recruiter assignment, and client relationships.",
  href: "/work/compass-crm",
  image: "/images/products/compassCRM.jpg",
  imageAlt: "Compass CRM recruiting operations dashboard",
};

export const jwChainProject: ProjectSummary = {
  name: "JW Chain Contractors",
  category: "Digital optimization · Client engagement",
  heading: "Improve an existing website without starting over.",
  summary: "Accessibility, performance, technical search optimization, and analytics for a civil construction business.",
  href: "/work/jw-chain-contractors",
};

export const budnickProject: ProjectSummary = {
  name: "Budnick Health Insurance",
  category: "Website strategy · Client project",
  heading: "Make insurance information easier to navigate.",
  summary: "A responsive digital presence built around clear service information and a direct contact experience.",
  href: "/work/budnick-health-insurance",
};

export const otherProjects: ProjectSummary[] = [
  {
    name: "ConstructFlow",
    category: "Independent construction software MVP",
    heading: "Centralize construction project information.",
    summary: "A project management platform designed for tasks, RFIs, change orders, and documentation.",
    href: "/work/constructflow",
    image: "/images/products/constructFlow.jpg",
    imageAlt: "ConstructFlow construction management dashboard",
  },
  {
    name: "Elite Ball Co.",
    category: "Business website project",
    heading: "Introduce a brand and its products clearly.",
    summary: "A responsive website that explains the value of reclaimed golf balls and prepares for future ecommerce.",
    href: "/work/elite-ball-co",
    image: "/images/products/elite-ball-co.jpg",
    imageAlt: "Elite Ball Co. business website",
  },
];
