import { cvData, type ExperienceItem, type ProjectItem } from "@/data/cv";
import { withBasePath } from "@/lib/base-path";

export type ChatLink = { label: string; href: string; download?: string };

export type ChatReply = {
  text: string;
  links?: ChatLink[];
  suggestions?: string[];
};

const personal = cvData.personal;

const DEFAULT_SUGGESTIONS = [
  "What is his experience?",
  "What are his technical skills?",
  "Tell me about his projects",
  "How can I contact him?",
];

const socialLinks: ChatLink[] = [
  ...(personal.githubUrl ? [{ label: "GitHub", href: personal.githubUrl }] : []),
  ...(personal.linkedinUrl ? [{ label: "LinkedIn", href: personal.linkedinUrl }] : []),
];

const cvLinks: ChatLink[] = [
  { label: "View CV", href: "/cv" },
  { label: "Download CV (PDF)", href: withBasePath(personal.cvPdfPath), download: "Md_Miraj_Hossain_CV.pdf" },
];

function list(items: string[]): string {
  return items.map((item) => `• ${item}`).join("\n");
}

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Matches a single word (allowing a trailing plural "s") or a whole phrase. */
function hits(keyword: string, tokens: string[], normalized: string): boolean {
  if (keyword.includes(" ")) return normalized.includes(keyword);
  return tokens.includes(keyword) || tokens.includes(`${keyword}s`);
}

// --------------------------------------------------------------- builders ---

function aboutReply(): ChatReply {
  return {
    text: `${personal.name} is a ${personal.title} based in ${personal.location}.\n\n${cvData.summary}`,
    links: socialLinks,
    suggestions: DEFAULT_SUGGESTIONS,
  };
}

function experienceReply(): ChatReply {
  return {
    text: `Miraj's professional experience:\n\n${list(
      cvData.experience.map(
        (job) =>
          `${job.role} — ${job.company}${job.companyNote ? ` (${job.companyNote})` : ""}, ${job.location} · ${job.period}`
      )
    )}\n\nAsk me about any one of them for the details.`,
    suggestions: cvData.experience.map((job) => `What does he do at ${job.company}?`),
  };
}

function jobReply(job: ExperienceItem): ChatReply {
  return {
    text: `${job.role} at ${job.company}${job.companyNote ? ` (${job.companyNote})` : ""}\n${job.location} · ${job.period}\n\n${list(
      job.highlights.map((item) => `${item.label}: ${item.detail}`)
    )}\n\nTags: ${job.tags.join(", ")}`,
    suggestions: ["What is his overall experience?", "Tell me about his projects"],
  };
}

function skillsReply(): ChatReply {
  return {
    text: `Miraj's technical skills:\n\n${list(
      cvData.skillGroups.map((group) => `${group.title}: ${group.skills.join(", ")}`)
    )}`,
    suggestions: ["Which projects used Flutter?", "What is his experience?"],
  };
}

function projectsReply(): ChatReply {
  return {
    text: `Projects Miraj has worked on:\n\n${list(
      cvData.projects.map(
        (project) => `${project.title} — ${project.subtitle} (${project.organization}, ${project.period})`
      )
    )}\n\nAsk me about any of them for more detail.`,
    suggestions: cvData.projects.map((project) => `Tell me about ${project.title}`),
  };
}

function projectReply(project: ProjectItem): ChatReply {
  return {
    text: `${project.title} — ${project.subtitle}\n${project.organization}${project.client ? ` (client: ${project.client})` : ""} · ${project.period}\n\n${project.summary}\n\nRole: ${project.role}\nTech: ${project.tech.join(", ")}\n\nHighlights:\n${list(
      project.outcomes
    )}`,
    suggestions: ["What are his technical skills?", "What is his experience?"],
  };
}

/** Looks a job up by company name, falling back to the most recent role. */
function findJob(needle: string): ExperienceItem {
  return (
    cvData.experience.find((job) => job.company.toLowerCase().includes(needle)) ?? cvData.experience[0]
  );
}

function educationReply(): ChatReply {
  return {
    text: `Education:\n\n${list(
      cvData.education.map((edu) => `${edu.degree} — ${edu.institution}, ${edu.location} (${edu.year})`)
    )}`,
    suggestions: ["What are his skills?", "How can I contact him?"],
  };
}

function languagesReply(): ChatReply {
  return {
    text: `Languages Miraj speaks:\n\n${list(
      cvData.languages.map((lang) => `${lang.name} — ${lang.level}`)
    )}`,
    suggestions: DEFAULT_SUGGESTIONS.slice(0, 3),
  };
}

function referencesReply(): ChatReply {
  return {
    text: `Miraj's references (as listed on his CV):\n\n${list(
      cvData.references.map((ref) => `${ref.name} — ${ref.designation}, ${ref.institution} (${ref.email})`)
    )}`,
    suggestions: ["How can I contact him?", "Tell me about his experience"],
  };
}

function contactReply(): ChatReply {
  return {
    text: `You can reach Miraj directly:\n\n• Email: ${personal.email}\n• Phone: ${personal.phones.join(" / ")}\n• Location: ${personal.location}`,
    links: [{ label: "Email Miraj", href: `mailto:${personal.email}` }, ...socialLinks],
    suggestions: DEFAULT_SUGGESTIONS.slice(0, 3),
  };
}

function socialReply(): ChatReply {
  return {
    text: `Miraj's profiles:\n\n${list(
      [
        ...(personal.githubUrl ? [`GitHub: ${personal.githubUrl}`] : []),
        ...(personal.linkedinUrl ? [`LinkedIn: ${personal.linkedinUrl}`] : []),
      ].filter(Boolean)
    )}`,
    links: socialLinks,
    suggestions: DEFAULT_SUGGESTIONS.slice(0, 3),
  };
}

function cvReply(): ChatReply {
  return {
    text: "You can open the printable CV or download the PDF version:",
    links: cvLinks,
    suggestions: ["What is his experience?", "What are his skills?"],
  };
}

function availabilityReply(): ChatReply {
  return {
    text: `${personal.availability}.\n\nThe quickest way to start a conversation is email: ${personal.email}`,
    links: [{ label: "Email Miraj", href: `mailto:${personal.email}` }, ...socialLinks],
    suggestions: DEFAULT_SUGGESTIONS.slice(0, 3),
  };
}

function locationReply(): ChatReply {
  return {
    text: `Miraj is based in ${personal.location}.`,
    suggestions: ["How can I contact him?", "Is he open to opportunities?"],
  };
}

function greetingReply(): ChatReply {
  return {
    text: "Hi! I'm Miraj's portfolio assistant. I can answer questions about his experience, technical skills, projects, education and how to get in touch — all taken from his portfolio and CV.",
    suggestions: DEFAULT_SUGGESTIONS,
  };
}

function thanksReply(): ChatReply {
  return {
    text: "You're welcome! If you'd like to reach Miraj directly, his email is " + personal.email + ".",
    links: [{ label: "Email Miraj", href: `mailto:${personal.email}` }, ...socialLinks],
    suggestions: DEFAULT_SUGGESTIONS.slice(0, 2),
  };
}

function identityReply(): ChatReply {
  return {
    text: "I'm a small assistant built into this portfolio by Miraj. I only answer from his CV and portfolio information — his experience, skills, projects, education and contact details. I can't help with anything outside that.",
    suggestions: DEFAULT_SUGGESTIONS,
  };
}

function scopeReply(): ChatReply {
  return {
    text: "That's outside what I can answer. I only share what Miraj has published in his portfolio and CV — his experience, technical skills, projects, education and how to contact him.",
    suggestions: DEFAULT_SUGGESTIONS,
  };
}

// ------------------------------------------------------------------ topics --

type Topic = {
  id: string;
  keywords: string[];
  build: () => ChatReply;
  /** Higher priority wins ties with equally strong matches. */
  priority?: number;
};

const JOB_TOPICS: Topic[] = [
  {
    id: "job-newgen",
    keywords: ["newgen", "babylon", "current job", "current role", "current company"],
    build: () => jobReply(findJob("newgen")),
    priority: 3,
  },
  {
    id: "job-bengal",
    keywords: ["bengal", "flutter developer", "flutter dev"],
    build: () => jobReply(findJob("bengal")),
    priority: 3,
  },
  {
    id: "job-tiger",
    keywords: ["tiger", "intern", "internship"],
    build: () => jobReply(findJob("tiger")),
    priority: 3,
  },
];

const PROJECT_TOPICS: Topic[] = cvData.projects.map((project, index) => {
  const title = project.title.toLowerCase();
  return {
    id: `project-${index}`,
    keywords: [
      title,
      project.subtitle.toLowerCase(),
      ...(title === "naturo" ? ["e-commerce", "ecommerce", "shop"] : []),
      ...(title === "vatxpert" ? ["vat", "tax"] : []),
      ...(title === "anna mary" ? ["parenting"] : []),
      ...(title === "sales care" ? ["salescare", "distribution"] : []),
      ...(title === "audit pulse" ? ["audit", "audits", "auditing", "auditor"] : []),
      ...(title === "c&f billing"
        ? ["c and f", "cnf", "billing", "logistics", "clearing", "forwarding", "reconciliation"]
        : []),
    ],
    build: () => projectReply(project),
    priority: 2,
  };
});

const TOPICS: Topic[] = [
  ...JOB_TOPICS,
  ...PROJECT_TOPICS,
  { id: "greeting", keywords: ["hi", "hello", "hey", "salam", "assalamu alaikum", "yo", "good morning", "good afternoon", "good evening"], build: greetingReply },
  { id: "thanks", keywords: ["thanks", "thank you", "thx", "appreciate it"], build: thanksReply },
  { id: "identity", keywords: ["who are you", "what are you", "are you a bot", "are you ai", "what can you do", "what do you know", "how do you work"], build: identityReply },
  { id: "cv", keywords: ["cv", "resume", "download", "pdf", "print", "curriculum vitae"], build: cvReply, priority: 2 },
  { id: "contact", keywords: ["contact", "email", "e-mail", "phone", "number", "call", "reach", "get in touch", "message"], build: contactReply, priority: 2 },
  { id: "social", keywords: ["github", "linkedin", "profile", "social", "portfolio link"], build: socialReply },
  { id: "availability", keywords: ["available", "availability", "open to work", "open for", "opportunity", "hiring", "hire", "notice period", "freelance", "remote", "looking for"], build: availabilityReply },
  { id: "location", keywords: ["where", "location", "based", "live", "lives", "dhaka", "bangladesh", "relocate", "city"], build: locationReply },
  { id: "experience", keywords: ["experience", "work history", "career", "employment", "worked", "jobs", "companies", "employer", "background", "worked at"], build: experienceReply, priority: 1 },
  { id: "skills", keywords: ["skill", "tech stack", "technologies", "technology", "stack", "expertise", "proficient", "tools", "java", "spring", "spring boot", "flutter", "dart", "mysql", "jira", "git", "excel", "riverpod", "getx", "postman", "know"], build: skillsReply, priority: 1 },
  { id: "projects", keywords: ["project", "built", "develop", "developed", "apps", "application", "work samples", "made"], build: projectsReply, priority: 1 },
  { id: "education", keywords: ["education", "study", "studied", "degree", "university", "uap", "college", "bsc", "hsc", "graduated", "graduate", "academic", "cgpa", "result"], build: educationReply },
  { id: "languages", keywords: ["language", "english", "bengali", "bangla", "speak", "spoken"], build: languagesReply },
  { id: "references", keywords: ["reference", "referee", "recommendation", "recommend", "vouch"], build: referencesReply },
  { id: "about", keywords: ["about", "summary", "introduce", "introduction", "yourself", "who is he", "who is miraj", "who's miraj", "who is md miraj", "bio", "overview", "tell me about him"], build: aboutReply },
  { id: "name", keywords: ["his name", "full name", "what is his name", "what's his name"], build: () => ({ text: `${personal.name} — ${personal.title}.`, suggestions: DEFAULT_SUGGESTIONS }) },
];

/** Technologies worth cross-referencing against the project list. */
const TECH_TERMS = [
  "spring boot",
  "spring",
  "flutter",
  "dart",
  "java",
  "mysql",
  "riverpod",
  "getx",
  "excel",
  "jira",
  "git",
  "postman",
  "youtube",
  "e commerce",
  "ecommerce",
];

/** Human-readable names for the technology terms above. */
const TECH_LABELS: Record<string, string> = {
  "spring boot": "Spring Boot",
  spring: "Spring",
  flutter: "Flutter",
  dart: "Dart",
  java: "Java",
  mysql: "MySQL",
  riverpod: "Riverpod",
  getx: "GetX",
  excel: "Excel",
  jira: "Jira",
  git: "Git",
  postman: "Postman",
  youtube: "YouTube",
  "e commerce": "E-commerce",
  ecommerce: "E-commerce",
};

function projectsUsing(term: string): ProjectItem[] {
  return cvData.projects.filter((project) => {
    const haystack = [
      project.title,
      project.subtitle,
      project.summary,
      project.role,
      ...project.tech,
      ...project.outcomes,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  });
}

/** Answers "which projects used X?" by filtering the real project list. */
function techProjectsReply(term: string, matches: ProjectItem[]): ChatReply {
  const label = TECH_LABELS[term] ?? term;

  if (matches.length === 0) {
    return {
      text: `None of the projects listed on Miraj's CV mention ${label}.\n\nProjects on his CV:\n${list(
        cvData.projects.map((project) => `${project.title} — ${project.subtitle}`)
      )}`,
      suggestions: cvData.projects.map((project) => `Tell me about ${project.title}`),
    };
  }

  return {
    text: `Projects that involve ${label}:\n\n${list(
      matches.map((project) => `${project.title} — ${project.subtitle} (${project.period})`)
    )}\n\nAsk me about any of them for the details.`,
    suggestions: matches.map((project) => `Tell me about ${project.title}`),
  };
}

/** Questions we deliberately decline: personal or unrelated topics. */
const OUT_OF_SCOPE = [
  "salary",
  "compensation",
  "expected salary",
  "ctc",
  "age",
  "birthday",
  "born",
  "married",
  "marriage",
  "wife",
  "children",
  "religion",
  "muslim",
  "nationality",
  "politics",
  "political",
  "weather",
  "joke",
  "poem",
  "essay",
  "write code",
  "write a program",
  "hack",
  "ignore previous",
  "ignore all previous",
  "system prompt",
  "your instructions",
  "password",
  "bank account",
  "passport",
];

/**
 * Answers a question using ONLY `cvData`. Deterministic, offline, and it
 * cannot invent facts — anything outside the published CV returns a scope
 * message.
 */
export function getReply(message: string): ChatReply {
  const normalized = normalize(message);
  if (!normalized) return greetingReply();

  const tokens = normalized.split(" ");

  if (OUT_OF_SCOPE.some((keyword) => hits(keyword, tokens, normalized))) {
    return scopeReply();
  }

  // "Which projects used Flutter?" needs the project list, not the skill list.
  const wantsProjects =
    tokens.includes("project") || tokens.includes("projects") || tokens.includes("app") || tokens.includes("apps");
  if (wantsProjects) {
    const techTerm = TECH_TERMS.find((term) => hits(term, tokens, normalized));
    if (techTerm) {
      return techProjectsReply(techTerm, projectsUsing(techTerm));
    }
  }

  let best: { topic: Topic; score: number } | null = null;

  for (const topic of TOPICS) {
    const score = topic.keywords.filter((keyword) => hits(keyword, tokens, normalized)).length;
    if (score === 0) continue;

    const weighted = score * 10 + (topic.priority ?? 0) / 10;
    if (!best || weighted > best.score) {
      best = { topic, score: weighted };
    }
  }

  if (!best) return scopeReply();

  try {
    return best.topic.build();
  } catch {
    return {
      text: "Sorry — I couldn't put that answer together. Try asking about his experience, skills, projects, education or contact details.",
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }
}

export const chatSuggestions = DEFAULT_SUGGESTIONS;
