export const profile = {
  name: "Sayeedul Islam Talukder",
  firstName: "Sayeedul",
  role: "Software Engineer (Full Stack Developer)",
  // specialties: [
  //   "Frontend Development",
  //   "Backend Development",
  //   "Full Stack Development",
  // ],
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "REST APIs",
  ],
  heroText:
    "Building Scalable Applications Through Clean Code & Thoughtful Engineering.",
  heroDescription:
    "Full Stack Software Engineer specializing in React, Next.js, TypeScript, Node.js, and PostgreSQL. I build responsive user experiences, reliable APIs, and maintainable backend systems.",
  resumeUrl:
    "https://docs.google.com/document/d/15eSH71xkV1ZJ1ScJwhzjqA8FvhwI5QCkf1U7kDVY06w/preview?format=pdf",
  about: [
    "Hi, I'm Sayeedul Islam Talukder, a Full Stack Software Engineer with 4+ years of professional experience, building and maintaining scalable web applications, REST APIs, and database-driven systems. I have contributed to three major projects and several smaller initiatives, building and maintaining scalable, reliable, and user-focused software applications.",
    "My expertise spans both frontend and backend development, with a strong focus on designing intuitive user interfaces, developing robust server-side functionality, building RESTful APIs, and managing database-driven applications. I prioritize clean, maintainable code, responsive design, application performance, and seamless integration between different system components.",
    "I have hands-on experience working with modern web technologies and developing dynamic features that address real-world business requirements. I value problem-solving, continuous learning, and collaboration, and I am passionate about leveraging technology to build efficient software solutions that deliver meaningful user experiences and long-term business value.",
  ],
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/islamsayeed13/",
    github: "https://github.com/Sayeed-Islam-Tazim/",
  },
  contact: {
    phone: "+88 01303023378",
    email: "sayeedulislamtalukder@gmail.com",
    location: "Dhaka, Bangladesh",
  },
  copyrightYear: new Date().getFullYear(),
};

export const heroImages = ["/images/cover.jpg", "/images/cover-2.jpg"];

export const navigation = [
  { label: "Home", href: "#section-header" },
  { label: "Services", href: "#section-services" },
  { label: "Projects", href: "#section-projects" },
  { label: "About Me", href: "#section-about" },
  { label: "Contact", href: "#section-footer" }
];

export const services = [
  {
    icon: "web",
    title: "Full-Stack Web Development",
    description:
      "I build end-to-end web applications, from responsive user interfaces to backend services and database integration. I focus on maintainable architecture, reliable functionality, and scalable application development.",
  },
  {
    icon: "code",
    title: "Frontend Engineering",
    description:
      "I develop responsive, reusable, and user-friendly interfaces using React, Next.js, TypeScript, and modern UI libraries. My work includes complex forms, data tables, dashboards, role-based interfaces, and API-driven experiences.",
  },
  {
    icon: "api",
    title: "Backend & API Development",
    description:
      "I build and maintain REST APIs and server-side features using Node.js and TypeScript. My experience includes AWS Lambda, request validation, authentication, authorization, third-party integrations, and efficient data handling.",
  },
  {
    icon: "database",
    title: "Database Design & Integration",
    description:
      "I work with relational databases such as PostgreSQL, integrating them with backend applications using Sequelize and SQL. My work includes data modeling, associations, complex queries, filtering, aggregation, and query optimization.",
  },
  {
    icon: "cloud",
    title: "Cloud & AWS Development",
    description:
      "I develop and troubleshoot serverless applications on AWS, working with Lambda functions, deployment configurations, environment variables, and service permissions for integrations such as Amazon Cognito and S3.",
  },
  {
    icon: "workflow",
    title: "System Integration & Automation",
    description:
      "I integrate external platforms and services into business workflows, including data enrichment, email outreach, document management, and spreadsheet exports. I focus on reliable integrations and proper success and error handling.",
  },
];

export const projects = [
  {
    title: "nFACT",
    image: "/images/nfact.png",
    alt: "nFACT platform preview",
    description:
      "Contributed to the development of a comprehensive platform designed to connect buyers and service providers in the construction and security industries. Developed and enhanced features for vendor management, compliance tracking, service locations, reporting, and administrative workflows to streamline business operations.",
    technologies: ["React", "TypeScript", "Node.js", "AWS", "PostgreSQL"],
    url: "https://nfact.com/",
  },
  {
    title: "Marketing Agency",
    image: "/images/marketing-agency.png",
    alt: "Marketing agency website preview",
    description:
      "Designed and developed a modern, responsive marketing agency website to showcase digital services and establish a professional online presence. Focused on clean UI design, reusable components, responsive layouts, and an engaging user experience to help businesses explore digital solutions.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
    ],
    url: "https://sayeedul-islam-talukder-marketing-agency.vercel.app/",
  },
  {
    title: "IMS",
    image: "/images/ims.png",
    alt: "IMS application preview",
    description:
      "Designed and developed a comprehensive system for the MRA Institute, a government organization, to streamline and enhance loan-related services. The system improves operational efficiency by ensuring processes and activities are systematically tracked and organized.",
    technologies: ["Angular", "Node.js", "OracleDB"],
    url: "https://ims2-dev.celloscope.net/",
  },
  {
    title: "MRA-IMS",
    image: "/images/mra.png",
    alt: "MRA-IMS application preview",
    description:
      "Designed and developed a system for the government's MRA Institute to facilitate loan-related services. The system enhances management efficiency by ensuring activities are systematically tracked and organized.",
    technologies: ["Angular", "Java", "PostgreSQL"],
    url: "https://ims.mra.gov.bd/",
  },
  {
    title: "Visitor Portal",
    image: "/images/visitor.png",
    alt: "Visitor Portal application preview",
    description:
      "Designed and developed a system for a data center that allows companies to schedule walk-in visits or make pre-arranged appointments. Visitor activities are documented, providing a comprehensive history of each visit.",
    technologies: ["Angular", "Node.js", "PostgreSQL"],
    url: "https://datahub.celloscope.net/",
  },
  {
    title: "D-Courier",
    image: "/images/dcourier.png",
    alt: "D-Courier application preview",
    description:
      "Designed and developed a system that facilitates sending and receiving products through designated merchants or agents. Riders handle product pickup and delivery, improving the courier experience for users.",
    technologies: ["Angular", "Node.js", "PostgreSQL"],
    url: "https://dcourier.celloscope.net/",
  },
];
