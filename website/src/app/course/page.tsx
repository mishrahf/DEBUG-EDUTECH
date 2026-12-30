import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/motion/Reveal";
import Link from "next/link";



export const dynamic = "force-dynamic";

const modules = [
  {
    title: "Module 1 — Linux Administration & AI Foundations",
    weeks: "Weeks 1–4",
    points: [
      "Linux fundamentals, OS architecture, filesystem, users, permissions & administration",
      "Linux commands, process management, services and system monitoring",
      "Introduction to AI applications, ChatGPT, Gemini and AI productivity tools",
      "Communication/PD: Introduction, classroom behaviour, confidence building, question-and-answer framing and basic conversations",
    ],
  },
  {
    title: "Module 2 — Linux Support, Networking & Database Fundamentals",
    weeks: "Weeks 5–8",
    points: [
      "Linux support, troubleshooting, logs and system monitoring commands",
      "Networking fundamentals, TCP/IP, DNS, ports and connectivity troubleshooting",
      "Database fundamentals, SQL queries and AI-assisted troubleshooting",
      "Communication/PD: Prepositions, asking about people, places and time, forming questions and answering everyday conversations",
    ],
  },
  {
    title: "Module 3 — Shell Scripting & Database Engineering",
    weeks: "Weeks 9–12",
    points: [
      "Shell scripting, variables, conditional statements, loops and functions",
      "SQL queries, joins, subqueries, aggregate functions and database objects",
      "AI-assisted scripting, debugging, logging and task automation",
      "Communication/PD: Why questions, present continuous tense, ongoing actions and correct usage of since/for",
    ],
  },
  {
    title: "Module 4 — Python Programming Fundamentals",
    weeks: "Weeks 13–16",
    points: [
      "Python syntax, variables, data types, operators and data structures",
      "Conditional statements, loops, functions, modules and packages",
      "Exception handling, file handling, JSON, CSV and AI-assisted development",
      "Communication/PD: Asking about completed actions, simple past tense and explaining previous activities",
    ],
  },
  {
    title: "Module 5 — Advanced Python Programming",
    weeks: "Weeks 17–20",
    points: [
      "Object-oriented programming, classes, objects, inheritance and polymorphism",
      "Decorators, generators, iterators, lambda functions and regular expressions",
      "Debugging, testing, logging and advanced Python automation",
      "Communication/PD: Correct usage of action verbs, verb forms (V1/V2/V3) and active vs passive actions",
    ],
  },
  {
    title: "Module 6 — Python Backend Engineering & LLM Fundamentals",
    weeks: "Weeks 21–24",
    points: [
      "Backend engineering, FastAPI, REST APIs and PostgreSQL integration",
      "Authentication, API validation, middleware and backend architecture",
      "LLM fundamentals, Llama, transformer architecture and tokenization",
      "Communication/PD: Asking follow-up questions, referring to previous questions and answers, and maintaining conversation context",
    ],
  },
  {
    title: "Module 7 — Backend Engineering & Data Science Foundations",
    weeks: "Weeks 25–28",
    points: [
      "Advanced backend development, asynchronous programming and API optimization",
      "NumPy, Pandas, data processing, cleaning and transformation",
      "RAG architecture, document loaders, preprocessing and chunking strategies",
      "Communication/PD: Project-based communication, explaining project workflows, technical discussions and team collaboration",
    ],
  },
  {
    title: "Module 8 — Python Data Science & RAG Engineering",
    weeks: "Weeks 29–32",
    points: [
      "Data science, statistical analysis, exploratory data analysis and visualization",
      "Embeddings, vector databases, FAISS, ChromaDB and semantic search",
      "RAG retrieval mechanisms, similarity search, metadata filtering and reranking",
      "Communication/PD: Correct usage of can, could and able to; expressing abilities, possibilities and requests",
    ],
  },
  {
    title: "Module 9 — AWS Cloud & AI Frameworks",
    weeks: "Weeks 33–36",
    points: [
      "AWS infrastructure, EC2, S3, IAM, VPC, networking and cloud services",
      "Cloud deployment, monitoring, security and infrastructure management",
      "LangChain, LangGraph, prompts, chains and AI workflow development",
      "Communication/PD: Pitching AI applications and products, explaining product benefits and presenting solutions to clients",
    ],
  },
  {
    title: "Module 10 — AWS, Azure & Project A Development",
    weeks: "Weeks 37–40",
    points: [
      "AWS advanced services, cloud architecture and Azure fundamentals",
      "Azure compute, storage, networking and identity management",
      "Project A: Requirements gathering, architecture design and AI application development",
      "Communication/PD: Interview etiquette, professional behaviour, resume introduction and technical interview preparation",
    ],
  },
  {
    title: "Module 11 — Azure Cloud & Project A Implementation",
    weeks: "Weeks 41–44",
    points: [
      "Azure cloud architecture, security, networking and monitoring",
      "Cloud deployment, backup, disaster recovery and cost optimization",
      "Project A: Application integration, testing, troubleshooting and final deployment",
      "Communication/PD: Client requirement gathering, understanding expectations, asking relevant questions and presenting solutions",
    ],
  },
  {
    title: "Module 12 — IT Operations, Monitoring & Agentic AI",
    weeks: "Weeks 45–48",
    points: [
      "ServiceNow, Jira, ITIL, incident management and enterprise ticket workflows",
      "Splunk, Grafana, monitoring, alerting, log analysis and RCA",
      "Agentic AI, tool calling, function calling and multi-agent orchestration",
      "Communication/PD: Used to, have to, need to and expressing professional responsibilities and work experience",
    ],
  },
  {
    title: "Module 13 — DevOps Engineering: Git, Docker & Kubernetes",
    weeks: "Weeks 49–52",
    points: [
      "Git, GitHub, branching, merging and collaborative version control workflows",
      "Docker architecture, images, containers, Dockerfile and Docker Compose",
      "Kubernetes architecture, Pods, Deployments, Services and orchestration",
      "Communication/PD: Past habits, used to, would, still, no longer and anymore in professional conversations",
    ],
  },
  {
    title: "Module 14 — CI/CD, Automation & Cloud AI",
    weeks: "Weeks 53–56",
    points: [
      "Jenkins architecture, CI/CD pipelines, build and deployment automation",
      "Ansible, configuration management, playbooks and infrastructure automation",
      "AWS Bedrock, Microsoft Foundry, foundation models and managed AI services",
      "Communication/PD: Conditionals, going to/gonna, want to/wanna and got to/gotta in everyday and workplace English",
    ],
  },
  {
    title: "Module 15 — Infrastructure as Code & Production AI Engineering",
    weeks: "Weeks 57–60",
    points: [
      "Terraform, infrastructure provisioning, modules and state management",
      "Prometheus, Grafana, metrics, alerting and production observability",
      "FastAPI, Docker, Kubernetes, CI/CD, AI evaluation and guardrails",
      "Communication/PD: Question tags, confirmation questions, professional meetings and technical discussions",
    ],
  },
  {
    title: "Module 16 — System Design & AI Voice Engineering",
    weeks: "Weeks 61–64",
    points: [
      "System design fundamentals, HLD, LLD, API architecture and design patterns",
      "Caching, queues, security, authentication and application architecture",
      "RAG application development, speech-to-text, text-to-speech and AI voice agents",
      "Communication/PD: Passive voice, active vs passive sentences and explaining technical processes without directly mentioning the doer",
    ],
  },
  {
    title: "Module 17 — Advanced System Design & Multi-Agent Engineering",
    weeks: "Weeks 65–68",
    points: [
      "Functional/non-functional requirements and client requirement gathering",
      "Scalability, availability, reliability, maintainability and distributed systems",
      "LangGraph multi-agent application development, coordination and orchestration",
      "Communication/PD: Supposed to, as...as, so...as and explaining comparisons, expectations and obligations",
    ],
  },
  {
    title: "Module 18 — Enterprise Architecture & Final AI Deployment",
    weeks: "Weeks 69–72",
    points: [
      "CAP theorem, PACELC theorem, vertical/horizontal scaling and microservices architecture",
      "AWS Bedrock, cloud AI deployment, production architecture and reliability",
      "Final enterprise AI application, end-to-end testing, evaluation and deployment",
      "Communication/PD: Connectors, linking words, professional presentations, client discussions and final interview preparation",
    ],
  },
];


export default function CoursePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <Reveal>
              <span className="terminal-chip inline-block rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground/70">
                THE_ONLY_COURSE_WE_TEACH
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                AI Forward Deployed Engineer (FDE) Program
              </h1>
              <p className="mt-3 max-w-2xl text-foreground/70">
                A 18-month, mentor-led program that trains engineers to sit with clients, understand real business
                problems, and ship working software — the exact skill set companies hire Forward Deployed Engineers for.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-xl font-bold sm:text-2xl">Curriculum</h2>
          <div className="mt-6 space-y-4">
            {modules.map((modules, i) => (
              <Reveal key={modules.title} delay={i * 0.08}>
                <div className="glass glow-border rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold">{modules.title}</h3>
                    <span className="terminal-chip text-xs text-foreground/50">{modules.weeks}</span>
                  </div>
                  <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-foreground/70">
                    {modules.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
            <Reveal>
              <h2 className="text-xl font-bold sm:text-2xl">Who is this for?</h2>
              <p className="mx-auto mt-2 max-w-2xl text-foreground/70">
                Graduates, early-career developers, or career switchers who want a role that blends hands-on coding
                with direct client interaction — not a purely backend or purely sales role.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-block rounded-full bg-gradient-to-r from-brand to-violet px-8 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-8px_var(--brand)] transition-transform duration-200 hover:scale-105"
              >
                Apply for the Next Cohort
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
