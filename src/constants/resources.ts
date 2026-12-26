export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  role: string;
  shortDescription: string;
  description: string;
  frameworks: string[];
  tools: string[];
  deployedLink: string;
  githubLink: string;
  imageUrl: string;
}

export const ProfileImageUrl =
  "https://avatars.githubusercontent.com/u/115608700?s=400&u=bf831a92813772fb388568f5227f3dc68debead7&v=4";

export const IntroParagraphs: string[] = [
  "Computer Science graduate specialising in Information Science and Engineering, with professional experience in full-stack development, AWS, and DevOps.",
  "Skilled in building scalable applications using Next.js, Node.js, and SQL, with hands-on experience in blockchain and AI-powered solutions.",
  "Knowledgeable in LLMs, RAG, LangChain, LangGraph, and MCP, with a strong interest in Applied AI and building practical AI-driven applications.",
];

export const SkillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Python", "Go", "SQL", "Solidity"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "Prisma", "TypeORM"],
  },
  {
    category: "Databases & Messaging",
    items: ["PostgreSQL", "MongoDB", "Redis", "Kafka"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Docker", "CI/CD", "Git", "GitHub"],
  },
  {
    category: "AI Technologies",
    items: ["LLMs", "RAG", "LangChain", "LangGraph", "MCP"],
  },
  {
    category: "Blockchain",
    items: ["Ethereum", "Solana", "Ethers.js", "Hardhat", "Foundry"],
  },
  {
    category: "Tools",
    items: ["Postman", "Claude Code", "Antigravity"],
  },
];

export const ExperienceContent = [
  {
    title: "Front-End Intern @TheAlterOffice",
    description: "Worked On a Customers management system built for ITW",
  },
];

export const projectDetails: ProjectItem[] = [
  {
    slug: "shorty",
    title: "Shorty — Full-Stack URL Shortener",
    role: "Full-Stack",
    shortDescription:
      "Built a Full-Stack URL Shortener with JWT authentication, Zod schema validation, custom aliases, link expiration, and click-tracking redirects, backed by PostgreSQL migrations, containerized with Docker, and automated via GitHub Actions CI/CD.",
    description:
      "Built a Full-Stack URL Shortener with JWT authentication, Zod schema validation, custom aliases, link expiration, and click-tracking redirects, backed by PostgreSQL migrations, containerized with Docker, and automated via GitHub Actions CI/CD.",
    frameworks: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "Next.js",
      "Tailwind CSS",
      "TypeORM",
      "Zod",
    ],
    tools: ["Git", "GitHub", "GitHub Actions", "Docker", "PostgreSQL", "Vitest"],
    deployedLink: "",
    githubLink: "https://github.com/mehan05/url-shortner.git",
    imageUrl: "",
  },
  {
    slug: "recipe-selling",
    title: "Recipe Selling Platform With Web3 Payment Integration",
    role: "Full-Stack",
    shortDescription:
      "Developed a Full-Stack MERN web application enabling chefs and users to create accounts, where chefs can post recipes with images while users explore recipes and purchase them using cryptocurrencies.",
    description:
      "Developed a Full-Stack MERN web application enabling chefs and users to create accounts, where chefs can post recipes with images while users explore recipes and purchase them using cryptocurrencies.",
    frameworks: [
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "Ethers.js",
    ],
    tools: ["Git", "GitHub", "MetaMask Wallet", "Postman", "VS Code"],
    deployedLink: "",
    githubLink: "https://github.com/mehan05/Recipe_Selling.git",
    imageUrl: "/projectImages/recipe_selling.png",
  },
  {
    slug: "chainguard",
    title: "ChainGuard — Decentralized Bug Bounty & Audit Escrow Platform",
    role: "Full-Stack Blockchain Developer",
    shortDescription:
      "Built a decentralized bug bounty platform on Ethereum Sepolia with smart contract-based escrow, automated payouts, encrypted vulnerability reports stored on IPFS, and a 5% protocol fee mechanism.",
    description:
      "Built a decentralized bug bounty platform on Ethereum Sepolia with smart contract-based escrow, automated payouts, encrypted vulnerability reports stored on IPFS, and a 5% protocol fee mechanism.",
    frameworks: ["Solidity", "Next.js", "TypeScript", "Wagmi", "Viem", "IPFS"],
    tools: ["Foundry", "Git", "Pinata", "MetaMask"],
    deployedLink: "https://chain-guard.netlify.app/",
    githubLink: "https://github.com/mehan05/chainGuard.git",
    imageUrl: "",
  },
  {
    slug: "shoppilot",
    title: "ShopPilot — E-commerce Customer Support Platform",
    role: "Full-Stack AI Engineer",
    shortDescription:
      "Developed an AI-powered customer support platform with multi-agent workflows for order tracking, cancellations, refund requests, and product queries, featuring RAG-based knowledge retrieval, human escalation, and secure role-based access control.",
    description:
      "Developed an AI-powered customer support platform with multi-agent workflows for order tracking, cancellations, refund requests, and product queries, featuring RAG-based knowledge retrieval, human escalation, and secure role-based access control.",
    frameworks: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "LangGraph",
      "Gemini",
      "MCP",
      "Celery",
      "Tailwind CSS",
    ],
    tools: ["Docker", "Redis", "PostgreSQL", "pgvector", "Nginx"],
    deployedLink: "",
    githubLink: "https://github.com/mehan05/ShopPilot.git",
    imageUrl: "",
  },
];
