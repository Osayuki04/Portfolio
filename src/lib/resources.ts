// Free guides and downloads shown on the homepage and at /resources.
//
// To add or publish a guide:
//   1. Drop the PDF into `public/guides/` using the exact `file` name below
//      (for the IDE guide: `public/guides/The-IDE-Guide.pdf`).
//   2. Optionally add a cover image to the same folder and set `coverImage`.
//      Without one, the guide uses the designed cover built from `cover`.
//   3. Rebuild / redeploy. Preview and download switch on automatically once
//      the file exists; until then the guide shows "PDF coming soon".
//
// Add a new guide by appending another object to `resources`.

export type Resource = {
  slug: string;
  title: string;
  /** Second, bolder line of the title. */
  titleEmphasis?: string;
  subtitle: string;
  description: string;
  /** File name inside public/guides/. */
  file: string;
  format: "PDF";
  /** e.g. "December 2026 edition". */
  edition?: string;
  pages?: number;
  /** Optional cover image inside public/guides/ (e.g. "ide-guide-cover.png"). */
  coverImage?: string;
  /** Designed cover, used when there is no coverImage. Mirrors the guide's own cover. */
  cover: {
    number: string;
    caption: string;
    items: string[];
    /** Vertical title on the light spine. */
    spine?: string;
    /** Small date at the foot of the spine, e.g. "Dec 2026". */
    date?: string;
    author?: string;
  };
  inside: string[];
  tags: string[];
};

// Newest first: the first guide is the one featured on the homepage.
export const resources: Resource[] = [
  {
    slug: "projects-that-get-you-hired",
    title: "20 portfolio projects.",
    titleEmphasis: "Real problems. Real depth.",
    subtitle: "Built for the UK graduate and junior market.",
    description:
      "A free 53-page guide to 20 portfolio projects for computer science students and graduates, each with a real problem, real depth and a four-week build plan.",
    file: "Projects-That-Get-You-Hired.pdf",
    format: "PDF",
    edition: "December 2026 edition",
    pages: 53,
    cover: {
      number: "20",
      caption: "Projects with story + depth",
      items: [
        "Ask Student Services",
        "Renters' Rights Checker",
        "Supply Chain Transparency Graph",
        "Companies House Red-Flag Finder",
        "Dependency PR Triage Bot",
        "The 8am Phone Line",
        "Lecture Recall",
        "Review Panel With a Scoreboard",
        "Receipts to HMRC",
        "Accessibility Auditor",
        "Private Caseworker Assistant",
        "Commute MCP Server",
        "ShiftSwap",
        "Lift Dispatch Lab",
        "Meet: Group Scheduling Engine",
        "Honest Survey",
        "Open Ledger for Small Charities",
        "Campus Textbook Marketplace",
        "Label Lens",
        "Remember: Spaced Repetition",
      ],
      // Two lines, like the guide's own spine.
      spine: "Projects that\nget you hired",
      date: "Dec 2026",
      author: "Osayuki Obazee",
    },
    // From the guide's contents page and "How to use this guide".
    inside: [
      "20 project ideas, each starting from a real problem people have, with enough depth to talk about for half an hour.",
      "Part one, AI engineering: RAG, agents, voice, multimodal search, evaluation and MCP servers.",
      "Part two, systems and product: real-time messaging, algorithms, privacy, payments and offline-first apps.",
      "For every project: the story, the architecture and stack, the four hardest parts, a four-week plan and the metrics to report.",
      "What UK employers want now, how to pick a project by the job you want, and how to present it so it gets read.",
    ],
    tags: ["Portfolio", "Projects", "Careers", "AI", "Full stack", "UK"],
  },
  {
    slug: "linkedin-playbook",
    title: "Build a LinkedIn profile that gets found.",
    titleEmphasis: "Learn from 80 real student profiles.",
    subtitle: "For computer science, cybersecurity and IT students.",
    description:
      "A free 55-page playbook for building a LinkedIn profile recruiters find, section by section, with 80 real student profiles to learn from.",
    file: "The-CS-LinkedIn-Playbook.pdf",
    format: "PDF",
    edition: "December 2026 edition",
    pages: 55,
    cover: {
      number: "80",
      caption: "Student profiles + the full playbook",
      items: [
        "Profile photo and 5 headshot tools",
        "Banner: layouts, tools, 8 AI prompts",
        "About section formula + examples",
        "Headlines, experience, skills",
        "Networking and message templates",
        "Posting and finding internships",
        "50 computer science profiles",
        "20 cybersecurity profiles",
        "10 IT profiles",
        "The final checklist",
      ],
      spine: "CS LinkedIn Playbook",
      date: "Dec 2026",
      author: "Osayuki Obazee",
    },
    // From the playbook's contents page and "How to use this playbook".
    inside: [
      "The first impression: your photo, five ways to get a pro headshot, your banner with AI prompts, and an About section formula.",
      "The rest of your profile: headline, settings that matter, experience, projects, Featured, skills and certificates.",
      "Networking without being awkward, posting as a student, and finding internships on LinkedIn.",
      "80 real student profiles to learn from: 50 computer science, 20 cybersecurity and 10 IT.",
      "A one-week plan and a final checklist. No experience needed: projects, clubs and hackathons all count.",
    ],
    tags: ["LinkedIn", "Careers", "Internships", "Computer Science", "Cybersecurity", "IT"],
  },
  {
    slug: "learning-javascript",
    title: "15 places to learn JavaScript.",
    titleEmphasis: "100 projects to build.",
    subtitle: "From your first line of code to AI agents.",
    description:
      "A free 49-page guide to the 15 best places to learn JavaScript, plus 100 projects to build, from your first script to AI agents.",
    file: "Learning-JavaScript.pdf",
    format: "PDF",
    edition: "December 2026 edition",
    pages: 49,
    cover: {
      number: "15",
      caption: "Places to learn + 100 projects",
      items: [
        "freeCodeCamp",
        "30 Days of JavaScript",
        "SuperSimpleDev",
        "Bro Code",
        "Programming with Mosh",
        "MDN",
        "javascript.info",
        "The Odin Project",
        "Eloquent JavaScript",
        "Scrimba",
        "web.dev Learn JavaScript",
        "JavaScript30",
        "Exercism",
        "You Don't Know JS Yet",
        "Full Stack Open",
      ],
      spine: "Learning JavaScript",
      date: "Dec 2026",
      author: "Osayuki Obazee",
    },
    // From the guide's contents page and "How to use this guide".
    inside: [
      "15 places to learn JavaScript, compared by format, cost and level.",
      "How to pick one by the way you learn, plus a 16-week roadmap.",
      "100 projects in four tiers: beginner, intermediate, advanced, and AI and machine learning.",
      "Each project lists its scope, key features, a time estimate and the libraries that help.",
      "Setup basics: running JavaScript in the browser console, installing Node.js and npm, and picking an editor.",
    ],
    tags: ["JavaScript", "Learning", "Projects", "Web", "AI", "Beginners"],
  },
  {
    slug: "learning-python",
    title: "15 places to learn Python.",
    titleEmphasis: "100 projects to build.",
    subtitle: "From your first line of code to AI agents.",
    description:
      "A free 49-page guide to the 15 best places to learn Python, plus 100 projects to build, from your first script to AI agents.",
    file: "Learning-Python.pdf",
    format: "PDF",
    edition: "December 2026 edition",
    pages: 49,
    cover: {
      number: "15",
      caption: "Places to learn + 100 projects",
      items: [
        "freeCodeCamp",
        "30 Days of Python",
        "Programming with Mosh",
        "Bro Code",
        "The Odin Project",
        "ML for Beginners",
        "CS50P",
        "Python for Everybody",
        "Automate the Boring Stuff",
        "Helsinki Python MOOC",
        "Corey Schafer",
        "Real Python",
        "Kaggle Learn",
        "Exercism",
        "Official Python Tutorial",
      ],
      spine: "Learning Python",
      date: "Dec 2026",
      author: "Osayuki Obazee",
    },
    // From the guide's contents page and "How to use this guide".
    inside: [
      "15 places to learn Python, compared by format, cost and level.",
      "How to pick one by the way you learn, plus a 16-week roadmap.",
      "100 projects in four tiers: beginner, intermediate, advanced, and AI and machine learning.",
      "Each project lists its scope, key features, a time estimate and the libraries that help.",
      "Setup basics: installing Python, managing packages with uv or venv, and picking an editor.",
    ],
    tags: ["Python", "Learning", "Projects", "AI", "Beginners"],
  },
  {
    slug: "ide-guide",
    title: "The ten best IDEs,",
    titleEmphasis: "ranked for what you build.",
    subtitle: "Vibecoding, Python, Java, JavaScript and C.",
    description:
      "A free 76-page guide that ranks ten code editors for the work you actually do, then walks you through installing and setting up the right one.",
    file: "The-IDE-Guide.pdf",
    format: "PDF",
    edition: "December 2026 edition",
    pages: 76,
    cover: {
      number: "10",
      caption: "Editors, ranked and set up",
      items: [
        "Cursor",
        "Visual Studio Code",
        "Google Antigravity",
        "Devin Desktop",
        "Zed",
        "IntelliJ IDEA",
        "PyCharm",
        "WebStorm",
        "CLion",
        "Visual Studio 2026",
      ],
      spine: "The IDE Guide",
      date: "Dec 2026",
      author: "Osayuki Obazee",
    },
    // From the guide's contents page and "How to use this guide".
    inside: [
      "A leaderboard scoring ten editors out of 10 for vibecoding, Python, Java, JavaScript and C, with the best pick in each.",
      "Rankings by use, so you can narrow the field to one or two editors.",
      "A chapter per editor: install it step by step, then add only the extensions you need.",
      "Toolchain setup, a quick picker and honorable mentions.",
      "Windows steps, plus the macOS and Linux route in every chapter.",
    ],
    tags: ["IDEs", "Vibecoding", "Python", "Java", "JavaScript", "C"],
  },
];

export function getResource(slug: string): Resource | undefined {
  return resources.find((r) => r.slug === slug);
}

/** Public URL of a guide's file. */
export const resourceUrl = (r: Resource) => `/guides/${r.file}`;
