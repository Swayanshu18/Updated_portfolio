/**
 * ALL site content lives here. Edit text, stats, links and diagram configs
 * without touching components.
 *
 * Placeholders still to fill in: [SPARKVR_LINK] and [AVATAR]. Any href that starts with "[" is
 * rendered as "link coming soon" instead of a broken link.
 */

import type { FlowConfig } from "@/components/system-flow/types";

export const isPlaceholder = (href?: string) => !href || href.startsWith("[");

/* ------------------------------------------------------------------ */
/* Site                                                                */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Swayanshu Rout",
  /** change to your real domain once deployed */
  url: "https://swayanshu-rout.vercel.app",
  /** `*word*` renders in italics */
  tagline: "I build the systems *AI agents* run on.",
  /** alternatives you can swap in for `tagline` */
  taglineAlternatives: [
    "Backend and AI engineer. I make agents safe to plug into real systems.",
    "Every request tells a story. This one is mine.",
  ],
  seo: {
    title: "Swayanshu Rout · Backend & AI Engineer",
    description:
      "Swayanshu Rout builds MCP servers, agent auth, NL-to-SQL platforms and multi-agent systems. HCI research at ACM CHI 2026 and MobileHCI '25.",
  },
  avatar: "[AVATAR]",
  honesty: "The systems below are illustrations of how my projects work, not live production traffic.",
  contact: {
    email: "swayanshu1808@gmail.com",
    phone: "+91-8340248619",
    phoneHref: "tel:+918340248619",
    github: { label: "github.com/Swayanshu18", href: "https://github.com/Swayanshu18" },
    linkedin: { label: "linkedin.com/in/swayanshu-rout", href: "https://www.linkedin.com/in/swayanshu-rout-37b022257/" },
    leetcode: { label: "leetcode.com/u/Mitochondria1808_", href: "https://leetcode.com/u/Mitochondria1808_/" },
    resume: "https://drive.google.com/file/d/109EZIbl7BmyqMpF3QG76aZV2uZxA7ZWe/view?usp=sharing",
  },
};

/* ------------------------------------------------------------------ */
/* The trace: every section is a hop with a latency timestamp          */
/* ------------------------------------------------------------------ */

export type HopId = "client" | "gateway" | "auth" | "agent" | "tools" | "data" | "response";

export interface TraceSpan {
  id: HopId;
  name: string;
  /** what this hop means on the page */
  section: string;
  start: number; // ms
  end: number; // ms
  depth: number; // nesting level in the waterfall
}

export const trace = {
  method: "POST",
  path: "/swayanshu",
  traceId: "7f3a9c21e4b0",
  totalMs: 262,
  spans: [
    { id: "client", name: "client", section: "Hello", start: 0, end: 262, depth: 0 },
    { id: "gateway", name: "gateway", section: "Experience", start: 12, end: 256, depth: 1 },
    { id: "auth", name: "auth", section: "Education", start: 31, end: 48, depth: 2 },
    { id: "agent", name: "agent", section: "Systems I've built", start: 48, end: 240, depth: 2 },
    { id: "tools", name: "tools", section: "Research", start: 140, end: 210, depth: 3 },
    { id: "data", name: "data", section: "Achievements & stack", start: 210, end: 236, depth: 3 },
    { id: "response", name: "response", section: "200 OK", start: 250, end: 262, depth: 1 },
  ] satisfies TraceSpan[],
};

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  eyebrow: "Backend & AI engineer",
  intro:
    "Software Engineering Intern at Josys, building MCP infrastructure and agentic data tools. Final-year B.Tech at RGIPT. HCI researcher on the side.",
  primaryCta: "Follow the request",
  secondaryCta: "Skip to the readable version",
  headers: [
    ["host", "portfolio"],
    ["accept", "application/json"],
    ["x-intent", "hire | collaborate"],
  ] as [string, string][],
};

/* ------------------------------------------------------------------ */
/* Experience & education                                              */
/* ------------------------------------------------------------------ */

export interface Job {
  role: string;
  org: string;
  /** organization website (or "[PLACEHOLDER]") */
  orgHref?: string;
  period: string;
  points: string[];
  /** related links: "#project-…" jumps to a diagram on this page */
  links?: { label: string; href: string }[];
}

export const experience: Job[] = [
  {
    role: "Software Engineering Intern",
    org: "Josys",
    orgHref: "https://josys.com/",
    period: "Jan 2026 – present",
    points: [
      "MCP server and Agent Auth Hub: governed access to 40+ enterprise tools.",
      "Agentic NL-to-SQL platform on BigQuery: reporting from 2 business days to 2–3 hours.",
      "Semgrep + AI-driven PR security workflows across 250+ repositories.",
      "GCP analytics pipelines with Cloud SQL and BigQuery.",
    ],
    links: [
      { label: "MCP server diagram", href: "#project-mcp" },
      { label: "NL-to-SQL diagram", href: "#project-nl2sql" },
      { label: "PR security diagram", href: "#project-prsec" },
    ],
  },
  {
    role: "Research Intern",
    org: "Ubinet Labs, IIT Kharagpur",
    orgHref: "https://ubinet-iitkgp.github.io/ubinet/",
    period: "May – Jul 2024",
    points: ["AR-based HCI for smart homes.", "User testing with 15 participants."],
    links: [{ label: "CHI 2026 paper", href: "https://dl.acm.org/doi/full/10.1145/3772318.3791951" }],
  },
  {
    role: "Unity-XR Intern",
    org: "SparkVR",
    orgHref: "[SPARKVR_LINK]",
    period: "Aug – Sep 2024",
    points: [
      "Interactive 3D scenes for high-school curricula to improve engagement and understanding.",
      "Virtual environments that make complex concepts visual.",
    ],
  },
];

export const education = {
  degree: "B.Tech in Information Technology",
  school: "Rajiv Gandhi Institute of Petroleum Technology",
  schoolHref: "https://rgipt.ac.in/",
  note: "An Institute of National Importance",
  period: "Dec 2022 – Jun 2026",
  cpi: "8.71",
};

/* ------------------------------------------------------------------ */
/* Systems I've built                                                  */
/* ------------------------------------------------------------------ */

export interface Project {
  id: string;
  letter: string;
  org?: string;
  title: string;
  summary: string[];
  stats: { value: string; label: string }[];
  stack: string[];
  links: { label: string; href: string }[];
  flow?: FlowConfig;
  /** custom visual under the diagram (see components/toys) */
  toy?: "tables" | "repos" | "maintenance" | "leaf";
}

/* ---- A. Enterprise MCP Server & Agent Auth Hub ---- */

const flowMcp: FlowConfig = {
  id: "mcp",
  title: "mcp-server · tools/call",
  ariaLabel:
    "Diagram: an AI client such as Claude, Cursor or Agent Hub sends a tool call to the MCP server. The MCP server asks the Agent Auth Hub to validate the agent token; the Auth Hub checks a Redis cache and MongoDB, which is the source of truth. If the token is valid, the tool registry validates the input schema and calls the Open APIs (40+ tools for people, devices, apps and organizations), and the result flows back to the client. If the token has been revoked, the Auth Hub returns 401 and the call is blocked.",
  size: { w: 1000, h: 370 },
  sizeMobile: { w: 400, h: 660 },
  nodes: [
    { id: "client", label: "AI client", sub: "Claude · Cursor · Agent Hub", subMobile: "Claude · Cursor", kind: "client", at: { x: 110, y: 185 }, atMobile: { x: 200, y: 40 } },
    { id: "mcp", label: "MCP Server", sub: "NestJS", kind: "service", at: { x: 335, y: 185 }, atMobile: { x: 200, y: 140 } },
    { id: "auth", label: "Agent Auth Hub", sub: "token validation", kind: "auth", at: { x: 590, y: 80 }, atMobile: { x: 200, y: 250 } },
    { id: "redis", label: "Redis", sub: "cache", kind: "cache", at: { x: 855, y: 42 }, atMobile: { x: 110, y: 355 } },
    { id: "mongo", label: "MongoDB", sub: "source of truth", kind: "db", at: { x: 855, y: 122 }, atMobile: { x: 290, y: 355 } },
    { id: "registry", label: "Tool registry", sub: "Zod · MCP annotations", subMobile: "Zod · annotations", kind: "tool", at: { x: 590, y: 295 }, atMobile: { x: 200, y: 480 } },
    { id: "josys", label: "Open APIs", sub: "people · devices · apps · orgs", subMobile: "40+ tools", kind: "external", at: { x: 855, y: 295 }, atMobile: { x: 200, y: 600 } },
  ],
  edges: [
    { id: "client-mcp", from: "client", to: "mcp" },
    { id: "mcp-auth", from: "mcp", to: "auth", via: [{ x: 462, y: 185 }, { x: 462, y: 80 }] },
    { id: "auth-redis", from: "auth", to: "redis", via: [{ x: 730, y: 80 }, { x: 730, y: 42 }] },
    { id: "auth-mongo", from: "auth", to: "mongo", via: [{ x: 730, y: 80 }, { x: 730, y: 122 }] },
    {
      id: "mcp-registry",
      from: "mcp",
      to: "registry",
      via: [{ x: 462, y: 185 }, { x: 462, y: 295 }],
      viaMobile: [{ x: 16, y: 140 }, { x: 16, y: 480 }],
    },
    { id: "registry-josys", from: "registry", to: "josys" },
  ],
  defaultSequence: "valid",
  sequences: {
    valid: [
      { hops: [{ edge: "client-mcp" }], ms: 2, log: ["[client] tools/call people.search {q: \"design team\"}"] },
      { hops: [{ edge: "mcp-auth" }], ms: 3, log: ["[mcp] bearer tok_9f2c → auth hub"] },
      { hops: [{ edge: "auth-redis" }, { edge: "auth-mongo" }], ms: 1 },
      {
        hops: [
          { edge: "auth-redis", kind: "response", reverse: true },
          { edge: "auth-mongo", kind: "response", reverse: true },
        ],
        ms: 8,
        log: ["~ [redis] agent profile hit (1ms)", "~ [mongo] tok_9f2c active · scope people:read"],
      },
      { hops: [{ edge: "mcp-auth", kind: "response", reverse: true }], ms: 3, pass: "auth", log: ["~ [auth] token validated (12ms)"] },
      { hops: [{ edge: "mcp-registry" }], ms: 4, log: ["[registry] people.search · zod schema ok · readOnlyHint"] },
      { hops: [{ edge: "registry-josys" }], ms: 52, log: ["[josys-api] GET /v1/people?department=design"] },
      { hops: [{ edge: "registry-josys", kind: "response", reverse: true }], ms: 9, log: ["~ [josys-api] 200 · 24 records (61ms)"] },
      { hops: [{ edge: "mcp-registry", kind: "response", reverse: true }], ms: 3 },
      {
        hops: [{ edge: "client-mcp", kind: "response", reverse: true }],
        ms: 2,
        log: ["~ [mcp] tools/call ok · 87ms"],
        status: { code: "200 OK", tone: "ok" },
        hold: 900,
      },
    ],
    revoked: [
      { hops: [{ edge: "client-mcp" }], ms: 2, log: ["[client] tools/call people.search {q: \"design team\"}"] },
      { hops: [{ edge: "mcp-auth" }], ms: 3, log: ["[mcp] bearer tok_9f2c → auth hub"] },
      { hops: [{ edge: "auth-redis" }, { edge: "auth-mongo" }], ms: 1 },
      {
        hops: [
          { edge: "auth-redis", kind: "response", reverse: true },
          { edge: "auth-mongo", kind: "error", reverse: true },
        ],
        ms: 7,
        fail: "mongo",
        log: ["[redis] miss · entry purged on revoke", "! [mongo] tok_9f2c status: revoked"],
      },
      { hops: [{ edge: "mcp-auth", kind: "error", reverse: true }], ms: 2, fail: "auth", log: ["! [auth] 401 token revoked (10ms)"] },
      {
        hops: [{ edge: "client-mcp", kind: "error", reverse: true }],
        ms: 1,
        log: ["! [mcp] 401 Unauthorized · tool never called"],
        status: { code: "401", tone: "err" },
        hold: 1400,
      },
    ],
  },
  interaction: {
    kind: "trigger",
    label: "Revoke token",
    resetLabel: "Re-issue token",
    sequence: "revoked",
    onTrigger: ["! [admin] revoke tok_9f2c → MongoDB updated, Redis key deleted"],
    onReset: ["~ [admin] new token issued for agent-hub/reporting"],
    hint: "Revoke the agent's token. The very next call fails at the Auth Hub: no stale cache.",
  },
};

/* ---- B. Agentic NL-to-SQL Reporting Platform ---- */

/** table names shown in project B's "matched tables" strip (illustrative, not real schemas) */
export const nl2sqlTables = [
  "app_licenses",
  "employees",
  "departments",
  "subscriptions",
  "renewals",
  "accounts",
  "devices",
  "device_assignments",
  "invoices",
  "usage_events",
  "tickets",
  "vendors",
];

const nl2sqlStart = (question: string, tables: string[]) => [
  { hops: [{ edge: "user-retriever" }], ms: 0, log: [`[question] "${question}"`] },
  { hops: [{ edge: "retriever-schema" }], ms: 38, log: ["[retriever] bm25 + embeddings · top-k merged"] },
  {
    hops: [{ edge: "schema-llm" }],
    ms: 12,
    highlight: ["schema"],
    cue: `tables:${tables.join(",")}`,
    log: [`~ [schema] ${tables.length} of 90+ tables matched`],
  },
];

const nl2sqlFinish = (rows: number) => [
  { hops: [{ edge: "validator-bq" }], ms: 40, pass: "validator", log: ["~ [validator] columns ok · dry run passed"] },
  { hops: [{ edge: "bq-report" }], ms: 2100, log: [`~ [bigquery] ${rows} rows (2.1s)`] },
  {
    ms: 30,
    pass: "report",
    log: ["~ [report] validated · sent to requester"],
    status: { code: "200 OK", tone: "ok" as const },
    hold: 1200,
  },
];

const flowNl2sql: FlowConfig = {
  id: "nl2sql",
  title: "nl2sql · report request",
  ariaLabel:
    "Diagram: a business user's question goes to a hybrid retriever that merges BM25 and embedding search to pick relevant tables from 90+ BigQuery tables. The schema context goes to an LLM SQL generator; a SQL validator checks the query, sending it back to the LLM if a column is wrong, then BigQuery runs it and a validated report is returned.",
  size: { w: 1000, h: 330 },
  sizeMobile: { w: 400, h: 680 },
  nodes: [
    { id: "user", label: "Question", sub: "GTM · CS · Product", kind: "user", at: { x: 110, y: 80 }, atMobile: { x: 200, y: 40 } },
    { id: "retriever", label: "Hybrid retriever", sub: "BM25 + embeddings", kind: "search", at: { x: 370, y: 80 }, atMobile: { x: 200, y: 140 } },
    { id: "schema", label: "Schema context", sub: "90+ BigQuery tables", kind: "db", at: { x: 630, y: 80 }, atMobile: { x: 200, y: 240 } },
    { id: "llm", label: "SQL generator", sub: "LLM", kind: "llm", at: { x: 890, y: 80 }, atMobile: { x: 200, y: 340 } },
    { id: "validator", label: "SQL validator", sub: "columns · joins · dry run", subMobile: "columns · dry run", kind: "validator", at: { x: 890, y: 250 }, atMobile: { x: 200, y: 440 } },
    { id: "bq", label: "BigQuery", sub: "warehouse", kind: "db", at: { x: 630, y: 250 }, atMobile: { x: 200, y: 540 } },
    { id: "report", label: "Validated report", sub: "back to the requester", subMobile: "to the requester", kind: "doc", at: { x: 370, y: 250 }, atMobile: { x: 200, y: 640 } },
  ],
  edges: [
    { id: "user-retriever", from: "user", to: "retriever" },
    { id: "retriever-schema", from: "retriever", to: "schema" },
    { id: "schema-llm", from: "schema", to: "llm" },
    { id: "llm-validator", from: "llm", to: "validator" },
    { id: "validator-bq", from: "validator", to: "bq" },
    { id: "bq-report", from: "bq", to: "report" },
  ],
  defaultSequence: "q1",
  sequences: {
    q1: [
      ...nl2sqlStart("Which teams have the most unused licenses?", ["app_licenses", "employees", "departments"]),
      { hops: [{ edge: "llm-validator" }], ms: 900, log: ["[llm] drafted SQL · 2 joins · GROUP BY department"] },
      ...nl2sqlFinish(14),
    ],
    q2: [
      ...nl2sqlStart("Show renewals due next quarter by account", ["subscriptions", "renewals", "accounts"]),
      { hops: [{ edge: "llm-validator" }], ms: 880, log: ["[llm] drafted SQL · WHERE renewal_dt < …"] },
      {
        hops: [{ edge: "llm-validator", kind: "error", reverse: true }],
        ms: 6,
        fail: "validator",
        log: ["! [validator] unknown column renewals.renewal_dt"],
      },
      { hops: [{ edge: "llm-validator" }], ms: 640, log: ["[llm] retry with schema hint → renewal_date"] },
      ...nl2sqlFinish(37),
    ],
    q3: [
      ...nl2sqlStart("How many devices are unassigned?", ["devices", "device_assignments"]),
      { hops: [{ edge: "llm-validator" }], ms: 720, log: ["[llm] drafted SQL · LEFT JOIN … IS NULL"] },
      ...nl2sqlFinish(1),
    ],
  },
  interaction: {
    kind: "chips",
    label: "Ask",
    options: [
      { id: "q1", label: "Which teams have the most unused licenses?", sequence: "q1" },
      { id: "q2", label: "Renewals due next quarter, by account", sequence: "q2" },
      { id: "q3", label: "How many devices are unassigned?", sequence: "q3" },
    ],
  },
};

/* ---- C. AI-driven PR Security Workflow ---- */

const flowPrSec: FlowConfig = {
  id: "prsec",
  title: "pr-security · on: pull_request",
  ariaLabel:
    "Diagram: opening a pull request triggers a GitHub Action that runs a Semgrep SAST scan. Findings go to an AI remediation step, which pushes a suggested fix back to the pull request.",
  size: { w: 1000, h: 300 },
  sizeMobile: { w: 400, h: 580 },
  nodes: [
    { id: "pr", label: "Pull request", sub: "opened", kind: "git", at: { x: 110, y: 75 }, atMobile: { x: 200, y: 40 } },
    { id: "action", label: "GitHub Action", sub: "on: pull_request", kind: "gear", at: { x: 370, y: 75 }, atMobile: { x: 200, y: 140 } },
    { id: "semgrep", label: "Semgrep SAST", sub: "scan changed files", kind: "validator", at: { x: 630, y: 75 }, atMobile: { x: 200, y: 240 } },
    { id: "findings", label: "Findings", sub: "rule · file · line", kind: "alert", at: { x: 890, y: 75 }, atMobile: { x: 200, y: 340 } },
    { id: "ai", label: "AI remediation", sub: "LLM proposes a patch", kind: "llm", at: { x: 890, y: 225 }, atMobile: { x: 200, y: 440 } },
    { id: "fix", label: "Suggested fix", sub: "pushed back to the PR", subMobile: "pushed to the PR", kind: "git", at: { x: 500, y: 225 }, atMobile: { x: 200, y: 540 } },
  ],
  edges: [
    { id: "pr-action", from: "pr", to: "action" },
    { id: "action-semgrep", from: "action", to: "semgrep" },
    { id: "semgrep-findings", from: "semgrep", to: "findings" },
    { id: "findings-ai", from: "findings", to: "ai" },
    { id: "ai-fix", from: "ai", to: "fix" },
    { id: "fix-pr", from: "fix", to: "pr", via: [{ x: 110, y: 225 }], viaMobile: [{ x: 16, y: 540 }, { x: 16, y: 40 }] },
  ],
  defaultSequence: "scan",
  sequences: {
    scan: [
      { hops: [{ edge: "pr-action" }], ms: 0, cue: "repo", log: ["[github] PR opened · 6 files changed"] },
      { hops: [{ edge: "action-semgrep" }], ms: 4200, log: ["[action] checkout · semgrep ci"] },
      {
        hops: [{ edge: "semgrep-findings", kind: "error" }],
        ms: 9800,
        fail: "findings",
        log: ["! [semgrep] 1 finding · sql injection (high)"],
      },
      { hops: [{ edge: "findings-ai" }], ms: 120, log: ["[ai] reading rule, file and surrounding code"] },
      { hops: [{ edge: "ai-fix", kind: "response" }], ms: 3100, log: ["~ [ai] patch: parameterized query"] },
      {
        hops: [{ edge: "fix-pr", kind: "response" }],
        ms: 600,
        pass: "pr",
        log: ["~ [github] suggestion posted on the PR"],
        status: { code: "fix suggested", tone: "ok" },
        hold: 1100,
      },
    ],
  },
};

/* ---- D. Multi-Agent Predictive Maintenance ---- */

const flowMaintenance: FlowConfig = {
  id: "maintenance",
  title: "maintenance · orchestrator",
  ariaLabel:
    "Diagram: a sensor data stream feeds a master orchestrator, which coordinates six agents in a hub-and-spoke layout: diagnostics, remaining-useful-life prediction, demand forecasting, alerts, service booking and reporting. An alert ends with a booked service slot.",
  size: { w: 1000, h: 420 },
  sizeMobile: { w: 400, h: 530 },
  nodes: [
    { id: "sensor", label: "Sensor stream", sub: "vibration · temp · load", subMobile: "vibration · temp", kind: "sensor", at: { x: 110, y: 210 }, atMobile: { x: 200, y: 40 } },
    { id: "orch", label: "Orchestrator", sub: "master agent", kind: "agent", at: { x: 520, y: 210 }, atMobile: { x: 200, y: 265 } },
    { id: "diag", label: "Diagnostics", sub: "agent", kind: "agent", at: { x: 330, y: 60 }, atMobile: { x: 110, y: 150 } },
    { id: "rul", label: "RUL prediction", sub: "scikit-learn", kind: "model", at: { x: 710, y: 60 }, atMobile: { x: 290, y: 150 } },
    { id: "forecast", label: "Demand forecast", sub: "ARIMA", kind: "chart", at: { x: 880, y: 150 }, atMobile: { x: 110, y: 380 } },
    { id: "alerts", label: "Alerts", sub: "agent", kind: "alert", at: { x: 330, y: 360 }, atMobile: { x: 290, y: 380 } },
    { id: "booking", label: "Service booking", sub: "agent", kind: "agent", at: { x: 710, y: 360 }, atMobile: { x: 110, y: 490 } },
    { id: "reporting", label: "Reporting", sub: "agent", kind: "doc", at: { x: 880, y: 270 }, atMobile: { x: 290, y: 490 } },
  ],
  edges: [
    { id: "sensor-orch", from: "sensor", to: "orch" },
    { id: "orch-diag", from: "orch", to: "diag" },
    { id: "orch-rul", from: "orch", to: "rul" },
    { id: "orch-forecast", from: "orch", to: "forecast" },
    { id: "orch-alerts", from: "orch", to: "alerts" },
    { id: "orch-booking", from: "orch", to: "booking", viaMobile: [{ x: 200, y: 435 }, { x: 110, y: 435 }] },
    { id: "orch-reporting", from: "orch", to: "reporting", viaMobile: [{ x: 200, y: 435 }, { x: 290, y: 435 }] },
  ],
  defaultSequence: "cycle",
  sequences: {
    cycle: [
      { hops: [{ edge: "sensor-orch" }], ms: 0, log: ["[stream] pump-07 vibration 4.2 mm/s ↑"] },
      { hops: [{ edge: "orch-diag" }], ms: 8 },
      { hops: [{ edge: "orch-diag", kind: "response", reverse: true }], ms: 30, log: ["~ [diagnostics] bearing-wear pattern"] },
      { hops: [{ edge: "orch-rul" }, { edge: "orch-forecast" }], ms: 6 },
      {
        hops: [
          { edge: "orch-rul", kind: "response", reverse: true },
          { edge: "orch-forecast", kind: "response", reverse: true },
        ],
        ms: 55,
        cue: "rul",
        log: ["~ [rul] 41 cycles remaining", "~ [forecast] ARIMA: demand ↑ next 4 weeks"],
      },
      { hops: [{ edge: "orch-alerts", kind: "error" }], ms: 4, cue: "alert", fail: "alerts", log: ["! [alerts] pump-07 below RUL threshold"] },
      { hops: [{ edge: "orch-booking" }], ms: 12 },
      {
        hops: [{ edge: "orch-booking", kind: "response", reverse: true }],
        ms: 90,
        cue: "booked",
        pass: "booking",
        log: ["~ [booking] service slot booked · Thu 10:00"],
      },
      {
        hops: [{ edge: "orch-reporting" }],
        ms: 20,
        log: ["[reporting] maintenance log updated"],
        status: { code: "slot booked", tone: "ok" },
        hold: 1300,
      },
    ],
  },
};

/* ---- E. Crop Health Analysis ---- */

const flowCrop: FlowConfig = {
  id: "crop",
  title: "crop-health · POST /analyze",
  ariaLabel:
    "Diagram: a leaf image is sent to a YOLO model that localizes pests, then to an EfficientNet classifier that identifies the disease. A FastAPI service returns a JSON response with bounding boxes and the diagnosis.",
  size: { w: 1000, h: 260 },
  sizeMobile: { w: 400, h: 480 },
  nodes: [
    { id: "image", label: "Leaf image", sub: "farmer upload", kind: "image", at: { x: 110, y: 70 }, atMobile: { x: 200, y: 40 } },
    { id: "yolo", label: "YOLO", sub: "pest localization", kind: "model", at: { x: 370, y: 70 }, atMobile: { x: 200, y: 140 } },
    { id: "effnet", label: "EfficientNet", sub: "disease classifier", kind: "model", at: { x: 630, y: 70 }, atMobile: { x: 200, y: 240 } },
    { id: "api", label: "FastAPI", sub: "REST", kind: "service", at: { x: 890, y: 70 }, atMobile: { x: 200, y: 340 } },
    { id: "json", label: "JSON response", sub: "boxes + diagnosis", kind: "doc", at: { x: 890, y: 200 }, atMobile: { x: 200, y: 440 } },
  ],
  edges: [
    { id: "image-yolo", from: "image", to: "yolo" },
    { id: "yolo-effnet", from: "yolo", to: "effnet" },
    { id: "effnet-api", from: "effnet", to: "api" },
    { id: "api-json", from: "api", to: "json" },
  ],
  defaultSequence: "analyze",
  sequences: {
    analyze: [
      { hops: [{ edge: "image-yolo" }], ms: 0, cue: "scan", log: ["[upload] leaf_0412.jpg · 1024×1024"] },
      { hops: [{ edge: "yolo-effnet" }], ms: 64, cue: "boxes", log: ["~ [yolo] 3 pests localized · conf 0.91"] },
      { hops: [{ edge: "effnet-api" }], ms: 41, cue: "class", log: ["~ [efficientnet] leaf_blight · p=0.97"] },
      {
        hops: [{ edge: "api-json", kind: "response" }],
        ms: 9,
        cue: "json",
        log: ["~ [api] 200 · 114ms"],
        status: { code: "200 OK", tone: "ok" },
        hold: 1800,
      },
    ],
  },
};

/* ---- F. Adaptive Learning & Vocational Training ---- */

const flowLearning: FlowConfig = {
  id: "learning",
  title: "learning · adaptive path",
  ariaLabel:
    "Diagram: a student questionnaire feeds a recommendation engine that produces a career path, courses and VR training. In VR, a procedural agent watches learner events and gives real-time, safety-aware guidance. All three feed progress tracking.",
  size: { w: 1000, h: 470 },
  sizeMobile: { w: 400, h: 510 },
  nodes: [
    { id: "quiz", label: "Questionnaire", sub: "interests · aptitude", kind: "doc", at: { x: 110, y: 190 }, atMobile: { x: 200, y: 40 } },
    { id: "engine", label: "Recommendations", sub: "engine", kind: "llm", at: { x: 360, y: 190 }, atMobile: { x: 200, y: 140 } },
    { id: "path", label: "Career path", sub: "mapped to goals", kind: "chart", at: { x: 620, y: 70 }, atMobile: { x: 110, y: 250 } },
    { id: "courses", label: "Courses", sub: "multilingual", kind: "doc", at: { x: 620, y: 190 }, atMobile: { x: 290, y: 250 } },
    { id: "vr", label: "VR training", sub: "hands-on practice", kind: "vr", at: { x: 620, y: 310 }, atMobile: { x: 110, y: 360 } },
    { id: "proc", label: "Procedural agent", sub: "safety-aware guidance", subMobile: "safety guidance", kind: "agent", at: { x: 620, y: 430 }, atMobile: { x: 290, y: 360 } },
    { id: "progress", label: "Progress", sub: "assessments", kind: "chart", at: { x: 880, y: 190 }, atMobile: { x: 200, y: 470 } },
  ],
  edges: [
    { id: "quiz-engine", from: "quiz", to: "engine" },
    { id: "engine-path", from: "engine", to: "path", via: [{ x: 490, y: 190 }, { x: 490, y: 70 }] },
    { id: "engine-courses", from: "engine", to: "courses" },
    { id: "engine-vr", from: "engine", to: "vr", via: [{ x: 490, y: 190 }, { x: 490, y: 310 }], viaMobile: [{ x: 200, y: 305 }, { x: 110, y: 305 }] },
    { id: "vr-proc", from: "vr", to: "proc" },
    { id: "path-progress", from: "path", to: "progress", via: [{ x: 750, y: 70 }, { x: 750, y: 190 }], viaMobile: [{ x: 16, y: 250 }, { x: 16, y: 470 }] },
    { id: "courses-progress", from: "courses", to: "progress", viaMobile: [{ x: 384, y: 250 }, { x: 384, y: 470 }] },
    { id: "vr-progress", from: "vr", to: "progress", via: [{ x: 750, y: 310 }, { x: 750, y: 190 }] },
  ],
  defaultSequence: "learn",
  sequences: {
    learn: [
      { hops: [{ edge: "quiz-engine" }], ms: 0, log: ["[questionnaire] interests: electrical · prefers hands-on"] },
      {
        hops: [{ edge: "engine-path" }, { edge: "engine-courses" }, { edge: "engine-vr" }],
        ms: 640,
        log: ["~ [engine] path + 4 courses + 2 VR labs"],
      },
      { hops: [{ edge: "vr-proc", kind: "error" }], ms: 16, fail: "vr", log: ["! [vr] event: touched live wire before isolating"] },
      {
        hops: [{ edge: "vr-proc", kind: "response", reverse: true }],
        ms: 210,
        pass: "vr",
        log: ["~ [agent] guidance: switch off the supply first"],
      },
      {
        hops: [{ edge: "path-progress" }, { edge: "courses-progress" }, { edge: "vr-progress" }],
        ms: 30,
        pass: "progress",
        log: ["~ [progress] module 2 of 6 complete"],
        status: { code: "on track", tone: "ok" },
        hold: 1300,
      },
    ],
  },
};

/* ---- Research: ChemVR-AI ---- */

export const flowChemVr: FlowConfig = {
  id: "chemvr",
  title: "chemvr-ai · sahayak",
  ariaLabel:
    "Diagram: in the VR chemistry lab, collider events go to a procedural safety agent, while the learner's voice questions go to a multilingual conceptual Q&A agent. Both feed Sahayak, the tutor, whose guidance flows back to the learner.",
  size: { w: 1000, h: 320 },
  sizeMobile: { w: 400, h: 420 },
  nodes: [
    { id: "lab", label: "VR lab", sub: "learner", kind: "vr", at: { x: 110, y: 160 }, atMobile: { x: 200, y: 40 } },
    { id: "collider", label: "Collider events", sub: "what the hands do", kind: "queue", at: { x: 380, y: 70 }, atMobile: { x: 110, y: 150 } },
    { id: "voice", label: "Voice", sub: "multilingual questions", subMobile: "multilingual", kind: "mic", at: { x: 380, y: 250 }, atMobile: { x: 290, y: 150 } },
    { id: "safety", label: "Safety agent", sub: "procedural", kind: "agent", at: { x: 640, y: 70 }, atMobile: { x: 110, y: 260 } },
    { id: "qa", label: "Q&A agent", sub: "conceptual", kind: "agent", at: { x: 640, y: 250 }, atMobile: { x: 290, y: 260 } },
    { id: "sahayak", label: "Sahayak", sub: "dual-agent LLM tutor", subMobile: "LLM tutor", kind: "llm", at: { x: 890, y: 160 }, atMobile: { x: 200, y: 380 } },
  ],
  edges: [
    { id: "lab-collider", from: "lab", to: "collider" },
    { id: "lab-voice", from: "lab", to: "voice" },
    { id: "collider-safety", from: "collider", to: "safety" },
    { id: "voice-qa", from: "voice", to: "qa" },
    { id: "safety-sahayak", from: "safety", to: "sahayak" },
    { id: "qa-sahayak", from: "qa", to: "sahayak" },
  ],
  defaultSequence: "unsafe",
  interaction: {
    kind: "chips",
    label: "Try",
    options: [
      { id: "unsafe", label: "Heat a sealed flask", sequence: "unsafe" },
      { id: "ask", label: "Ask why, in Hindi", sequence: "ask" },
      { id: "safe", label: "Follow the procedure", sequence: "safe" },
    ],
  },
  sequences: {
    unsafe: [
      { hops: [{ edge: "lab-collider" }], ms: 0, cue: "heat", log: ["[vr] collider: flask enters flame zone, stopper on"] },
      {
        hops: [{ edge: "collider-safety", kind: "error" }],
        ms: 8,
        fail: "safety",
        cue: "warn",
        log: ["! [safety] unsafe step: heating a sealed flask"],
        status: { code: "unsafe", tone: "err" },
      },
      { hops: [{ edge: "safety-sahayak", kind: "error" }], ms: 5 },
      { hops: [{ edge: "safety-sahayak", kind: "response", reverse: true }], ms: 320 },
      {
        hops: [{ edge: "collider-safety", kind: "response", reverse: true }, { edge: "lab-collider", kind: "response", reverse: true }],
        ms: 40,
        cue: "fix",
        log: ['~ [sahayak] "Remove the stopper before heating."'],
        status: { code: "corrected", tone: "ok" },
        hold: 2200,
      },
    ],
    ask: [
      { hops: [{ edge: "lab-voice" }], ms: 0, cue: "ask", log: ["[voice] question detected · hi-IN"] },
      { hops: [{ edge: "voice-qa" }, { edge: "qa-sahayak" }], ms: 410 },
      {
        hops: [{ edge: "qa-sahayak", kind: "response", reverse: true }, { edge: "voice-qa", kind: "response", reverse: true }],
        ms: 380,
      },
      {
        hops: [{ edge: "lab-voice", kind: "response", reverse: true }],
        ms: 60,
        pass: "sahayak",
        cue: "answer",
        log: ["~ [sahayak] answer spoken in Hindi"],
        status: { code: "guided", tone: "ok" },
        hold: 2600,
      },
    ],
    safe: [
      { hops: [{ edge: "lab-collider" }], ms: 0, cue: "unstopper", log: ["[vr] collider: stopper removed"] },
      { hops: [{ edge: "lab-collider" }], ms: 600, cue: "heat", log: ["[vr] collider: flask enters flame zone"] },
      {
        hops: [{ edge: "collider-safety" }],
        ms: 8,
        pass: "safety",
        cue: "valid",
        log: ["~ [safety] step valid: open flask over the flame"],
      },
      { hops: [{ edge: "safety-sahayak" }], ms: 5 },
      {
        hops: [{ edge: "safety-sahayak", kind: "response", reverse: true }, { edge: "collider-safety", kind: "response", reverse: true }],
        ms: 300,
      },
      {
        hops: [{ edge: "lab-collider", kind: "response", reverse: true }],
        ms: 40,
        cue: "ok",
        log: ['~ [sahayak] "Good. Watch for gentle bubbling."'],
        status: { code: "safe", tone: "ok" },
        hold: 2200,
      },
    ],
  },
};

export const projects: Project[] = [
  {
    id: "mcp",
    letter: "A",
    org: "Josys",
    title: "Enterprise MCP Server & Agent Auth Hub",
    summary: [
      "A production MCP server that exposes Josys people, device, application and organization APIs as governed tools, so Agent Hub agents and assistants like Claude and Cursor can act on live enterprise systems.",
      "New API modules plug into shared tool discovery, schema validation and MCP annotations without touching auth or agent-facing contracts.",
      "The Agent Auth Hub issues, rotates and revokes agent tokens, with MongoDB as the source of truth so a revoked token stops working immediately.",
    ],
    stats: [
      { value: "40+", label: "enterprise tools" },
      { value: "4", label: "API domains" },
    ],
    stack: ["NestJS", "TypeScript", "Zod", "MongoDB", "Redis"],
    links: [],
    flow: flowMcp,
  },
  {
    id: "nl2sql",
    letter: "B",
    org: "Josys",
    title: "Agentic NL-to-SQL Reporting Platform",
    summary: [
      "GTM, CS and Product teams ask questions in plain English and get validated business reports from BigQuery.",
      "Hybrid BM25 + embedding retrieval picks the right tables out of 90+, an LLM drafts SQL, and a validator checks it before anything runs.",
      "Fewer tickets to analytics engineers, faster answers for everyone else.",
    ],
    stats: [
      { value: "2 days → 2–3 h", label: "reporting turnaround" },
      { value: "90+", label: "warehouse tables" },
    ],
    stack: ["BigQuery", "LLM", "BM25", "Embeddings"],
    links: [],
    flow: flowNl2sql,
    toy: "tables",
  },
  {
    id: "prsec",
    letter: "C",
    org: "Josys",
    title: "AI-driven PR Security Workflow",
    summary: [
      "Every pull request triggers a GitHub Action that runs Semgrep SAST.",
      "Findings go to an AI remediation step that pushes a suggested fix back to the PR, so security review happens where developers already work.",
    ],
    stats: [{ value: "250+", label: "repositories" }],
    stack: ["GitHub Actions", "Semgrep", "LLM"],
    links: [],
    flow: flowPrSec,
    toy: "repos",
  },
  {
    id: "maintenance",
    letter: "D",
    title: "Multi-Agent Predictive Maintenance Platform",
    summary: [
      "A master orchestrator coordinates 6 autonomous agents for diagnostics, RUL prediction, demand forecasting, alerts, service booking and reporting.",
      "Remaining Useful Life is predicted with Scikit-learn, and ARIMA forecasts maintenance demand.",
      "A failure alert becomes a booked service slot without a human in the loop.",
    ],
    stats: [
      { value: "6", label: "autonomous agents" },
      { value: "0.77", label: "RUL model R²" },
    ],
    stack: ["Python", "Scikit-learn", "ARIMA"],
    links: [{ label: "Code", href: "https://github.com/Swayanshu18/Automotive-Predictive-Maintenance" }],
    flow: flowMaintenance,
    toy: "maintenance",
  },
  {
    id: "crop",
    letter: "E",
    title: "Crop Health Analysis System",
    summary: [
      "A leaf photo goes in; pest locations and a disease diagnosis come out.",
      "YOLO localizes pests, EfficientNet classifies disease, trained on a custom CCMT dataset with augmentation and transfer learning, served over FastAPI.",
    ],
    stats: [
      { value: "95%", label: "YOLO pest localization" },
      { value: "98%", label: "EfficientNet classification" },
    ],
    stack: ["YOLO", "EfficientNet", "FastAPI"],
    links: [{ label: "Code", href: "https://github.com/Swayanshu18/Crop-Analysis-System" }],
    flow: flowCrop,
    toy: "leaf",
  },
  {
    id: "learning",
    letter: "F",
    title: "AI-Driven Adaptive Learning & Vocational Training Platform",
    summary: [
      "A student questionnaire feeds a recommendation engine that maps career paths, courses and VR-based practical training.",
      "A procedural agent watches learner events and gives real-time, safety-aware guidance; progress tracking closes the loop.",
    ],
    stats: [],
    stack: ["LLM agents", "Recommendations", "VR"],
    links: [{ label: "Demo video", href: "https://www.youtube.com/watch?v=UhBiKgp1-5U" }],
    flow: flowLearning,
  },
];

/* ------------------------------------------------------------------ */
/* Research                                                            */
/* ------------------------------------------------------------------ */

/** text for the ChemVR lab bench under the diagram (illustrative, not study transcripts) */
export const chemLab = {
  idle: "waiting for the learner…",
  collider: "collider",
  colliderUnsafe: "unsafe: sealed + flame",
  colliderOk: "step valid",
  you: "you",
  tutor: "Sahayak",
  lang: "hi-IN",
  unsafeAgent: "safety agent · unsafe step: heating a sealed flask",
  validAgent: "safety agent · step valid",
  fix: "Remove the stopper before heating.",
  ok: "Good. Watch for gentle bubbling.",
  question: { text: "स्टॉपर क्यों हटाना है?", gloss: "Why remove the stopper?" },
  answer: {
    text: "बंद फ्लास्क गर्म करने से दबाव बढ़ता है, फ्लास्क टूट सकता है।",
    gloss: "Heating a sealed flask builds pressure; it can crack.",
    note: "spoken in Hindi",
  },
  pilot: {
    heading: "pilot",
    students: "10 students",
    knowledge: "knowledge",
    before: { label: "before", value: 46 },
    after: { label: "after", value: 84 },
    delta: "+38 pts",
    engagement: { label: "engagement", value: 4.6, max: 5 },
  },
};

/** text for the CO₂ AR room (illustrative) */
export const co2Lab = {
  header: "wrist sensor · AR view (illustrative)",
  ar: "AR",
  hint: "drag through the bubbles to disperse them",
  sensor: "wrist sensor",
  near: "CO₂ near you",
  levels: { high: "high", moderate: "moderate", fresh: "fresh" },
  vented: "bubbles vented",
  openWindow: "Open window",
  closeWindow: "Close window",
  caption: "Wrist-sized real-time sensor + smartphone AR game.",
  threshold: "1000 ppm",
  ariaLabel:
    "Interactive illustration of an AR view of a room: a person at a desk exhales CO₂ bubbles that gather around them. Dragging the pointer disperses the bubbles and opening the window lets them out; a wrist sensor shows the CO₂ level near the person.",
};

export const research = [
  {
    id: "chemvr",
    title: "ChemVR-AI: An Immersive VR Laboratory with Pedagogical Agents",
    venue: "MobileHCI '25 Adjunct",
    authors: "Co-authored with Rishi Jain and Gargi Srivastava",
    summary:
      "An immersive VR chemistry lab tutored by Sahayak, a real-time multilingual dual-agent LLM tutor: collider events feed a procedural safety agent, and voice questions feed a conceptual Q&A agent.",
    stats: [
      { value: "46% → 84%", label: "knowledge (+38 points)" },
      { value: "4.6/5", label: "engagement" },
      { value: "10", label: "student pilot" },
    ],
    link: "https://dl.acm.org/doi/10.1145/3737821.3748530",
  },
  {
    id: "co2",
    title: "From Invisible to Actionable: Augmented Reality Interactions with Indoor CO₂",
    venue: "ACM CHI 2026 · A* conference",
    authors:
      "Co-authored with Prasenjit Karmakar, Manjeet Yadav, Swadhin Pradhan and Prof. Sandip Chakraborty (IIT Kharagpur)",
    summary:
      "A wrist-sized real-time CO₂ sensor paired with a smartphone AR game that turns high-concentration zones into bubbles you can see and disperse.",
    stats: [{ value: "35", label: "study participants" }],
    link: "https://dl.acm.org/doi/full/10.1145/3772318.3791951",
  },
];

/* ------------------------------------------------------------------ */
/* Achievements                                                        */
/* ------------------------------------------------------------------ */

export const achievements = [
  {
    value: "1st",
    label: "Smart India Hackathon",
    note: "Government of India · 2024",
    link: { label: "Grand finale post", href: "https://www.linkedin.com/posts/thergipt_sih2024-sihgrandfinale2024-rgipt-activity-7273711219620900864-60_V" },
  },
  {
    value: "1st",
    label: "SIF ISRO Hackathon",
    note: "VR solution",
    link: { label: "Announcement", href: "https://www.linkedin.com/posts/hack2skill_congratulations-ugcPost-7156959127888388096-uFgN" },
  },
  {
    value: "800+",
    label: "DSA problems solved",
    note: "across platforms",
    link: { label: "LeetCode profile", href: "https://leetcode.com/u/Mitochondria1808_/" },
  },
  {
    value: "Top teams",
    label: "Scale +91 & Rajasthan Police Hackathons",
    note: "nationwide",
    link: { label: "Certificate", href: "https://drive.google.com/file/d/10QxsUgEsClroPTll-u8bkk1dnolqCy6N/view" },
  },
];

/* ------------------------------------------------------------------ */
/* Stack (rendered as a layered architecture, top to bottom)           */
/* ------------------------------------------------------------------ */

export const stack = [
  { layer: "clients", title: "Languages", items: ["Python", "TypeScript", "JavaScript", "C", "C++", "SQL"] },
  {
    layer: "services",
    title: "Backend",
    items: ["Node.js", "NestJS", "Express", "FastAPI", "Flask", "REST", "JWT", "Pydantic", "Zod"],
  },
  {
    layer: "ai",
    title: "AI / Agents",
    items: ["LangChain", "LangGraph", "MCP", "RAG", "Hugging Face", "PyTorch", "TensorFlow", "FAISS", "ChromaDB"],
  },
  {
    layer: "data",
    title: "Data & Cloud",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "BigQuery", "Cloud SQL", "GCP", "AWS (EC2, IAM)"],
  },
  { layer: "infra", title: "DevOps & Security", items: ["Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Semgrep"] },
];

/* ------------------------------------------------------------------ */
/* Career trace: every role, paper, project and hackathon is a span   */
/* (rendered by <TraceView>; replaces the old Experience list)        */
/* ------------------------------------------------------------------ */

export type SpanService = "education" | "industry" | "research" | "projects" | "competitions";

/** keys of the existing <SystemFlow> diagrams a span can embed in its details panel */
export type SystemFlowId =
  | "mcp-server"
  | "nl-to-sql"
  | "pr-security"
  | "predictive-maintenance"
  | "crop-health"
  | "adaptive-learning";

export const systemFlows: Record<SystemFlowId, FlowConfig> = {
  "mcp-server": flowMcp,
  "nl-to-sql": flowNl2sql,
  "pr-security": flowPrSec,
  "predictive-maintenance": flowMaintenance,
  "crop-health": flowCrop,
  "adaptive-learning": flowLearning,
};

/**
 * Dates are "YYYY-MM". "[DATE]" = not filled in yet: the span is hidden from the waterfall
 * (it stays in the changelog) until a real month is set.
 */
export type SpanDate = string;

export interface SpanEvent {
  /**
   * "YYYY-MM"; "end" = the span's last month; "[DATE]" = not known yet;
   * omitted = an undated fact (shown in the details panel only)
   */
  date?: SpanDate;
  label: string;
}

export interface Span {
  id: string;
  parentId?: string;
  name: string;
  /** full name: shown in the details panel and tooltip */
  org: string;
  /** compact name for the tree column (falls back to `org`) */
  shortOrg?: string;
  service: SpanService;
  start: SpanDate;
  /** null = still open (ongoing) */
  end: SpanDate | null;
  location?: string;
  attributes: Record<string, string>;
  bullets: string[];
  metrics?: { label: string; value: string }[];
  events?: SpanEvent[];
  stack: string[];
  links?: { label: string; url: string }[];
  coAuthors?: string[];
  systemFlowId?: SystemFlowId;
  /** start collapsed in the tree */
  collapsed?: boolean;
  /** children without dates are drawn as diamonds on this span's bar instead of rows */
  childEvents?: boolean;
  /** a single-day win: drawn as one gold diamond on its row, not a bar */
  instant?: boolean;
  /** text next to an instant span's diamond, e.g. "1st place" */
  markerLabel?: string;
}

export const spans: Span[] = [
  /* 1 · root */
  {
    id: "btech",
    name: "B.Tech, Information Technology",
    org: "Rajiv Gandhi Institute of Petroleum Technology",
    shortOrg: "RGIPT",
    service: "education",
    start: "2022-12",
    end: "2026-06",
    attributes: { CPI: "8.71", institute: "Institute of National Importance" },
    bullets: [],
    events: [{ label: "800+ DSA problems solved" }, { date: "2026-06", label: "graduated" }],
    stack: [],
    links: [
      { label: "RGIPT", url: "https://rgipt.ac.in/" },
      { label: "LeetCode profile", url: "https://leetcode.com/u/Mitochondria1808_/" },
    ],
  },

  /* 2 · IIT Kharagpur research */
  {
    id: "ubinet",
    parentId: "btech",
    name: "Research Intern",
    org: "Ubinet Labs, IIT Kharagpur",
    service: "research",
    start: "2024-05",
    end: "2024-07",
    attributes: { org: "Ubinet Labs · IIT KGP", role: "Research Intern", participants: "15" },
    bullets: [
      "AR-based human-computer interaction design for smart homes.",
      "Developed interfaces for smart devices.",
      "Ran user testing with 15 participants to optimize usability.",
    ],
    stack: ["AR", "Unity"],
    links: [{ label: "Ubinet Labs", url: "https://ubinet-iitkgp.github.io/ubinet/" }],
  },
  /* 2a · CHI paper */
  {
    id: "chi-co2",
    parentId: "ubinet",
    name: "From Invisible to Actionable: Augmented Reality Interactions with Indoor CO₂",
    org: "Ubinet Labs, IIT Kharagpur",
    service: "research",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { venue: "ACM CHI 2026", rank: "A*", participants: "35" },
    bullets: [
      "Wrist-sized real-time CO₂ sensor paired with a smartphone AR game that visualizes localized “CO₂ bubbles” and guides users to disperse high-concentration zones.",
      "35-participant study showing stronger engagement and deeper awareness of CO₂ health impacts.",
    ],
    metrics: [{ label: "study participants", value: "35" }],
    events: [{ date: "end", label: "paper accepted · ACM CHI 2026" }],
    stack: ["AR"],
    links: [{ label: "Read on ACM", url: "https://dl.acm.org/doi/full/10.1145/3772318.3791951" }],
    coAuthors: [
      "Prasenjit Karmakar",
      "Manjeet Yadav",
      "Swadhin Pradhan",
      "Prof. Sandip Chakraborty (IIT Kharagpur)",
    ],
  },

  /* 3 · SparkVR */
  {
    id: "sparkvr",
    parentId: "btech",
    name: "Unity-XR Intern",
    org: "SparkVR",
    service: "industry",
    start: "2024-08",
    end: "2024-09",
    attributes: { org: "SparkVR", role: "Unity-XR Intern", duration: "1mo" },
    bullets: [
      "Created interactive 3D scenes for high school curricula, helping students understand complex concepts in virtual environments.",
      "Focused on improving student engagement through hands-on XR interactions.",
    ],
    stack: ["Unity", "XR"],
  },

  /* 4 · IVE Australia */
  {
    id: "ive",
    parentId: "btech",
    name: "Research Intern",
    org: "Australian Research Centre for Interactive and Virtual Environments (IVE), University of South Australia (now Adelaide University)",
    shortOrg: "IVE · UniSA",
    service: "research",
    start: "2025-05",
    end: "2025-11",
    location: "Remote",
    attributes: { org: "IVE · UniSA", mode: "remote", duration: "7mo" },
    bullets: ["[ADD 2–3 BULLETS]"],
    stack: ["[ADD]"],
  },

  /* 5 · ChemVR-AI paper */
  {
    id: "chemvr",
    parentId: "btech",
    name: "ChemVR-AI: An Immersive VR Laboratory with Pedagogical Agents",
    org: "MobileHCI '25 Adjunct",
    service: "research",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { venue: "MobileHCI '25 Adjunct", pilot: "10 students" },
    bullets: [
      "Sahayak: a real-time multilingual dual-agent LLM tutor combining collider-based procedural safety tracking with voice-driven conceptual Q&A.",
    ],
    metrics: [
      { label: "knowledge", value: "46% → 84%" },
      { label: "gain", value: "+38 pts" },
      { label: "engagement", value: "4.6/5" },
      { label: "pilot", value: "10 students" },
    ],
    events: [{ date: "end", label: "published · MobileHCI '25 Adjunct" }],
    stack: [],
    links: [{ label: "Read on ACM", url: "https://dl.acm.org/doi/10.1145/3737821.3748530" }],
    coAuthors: ["Rishi Jain", "Gargi Srivastava"],
  },

  /* 6–7 · competitions: single-day wins (months approximated from the LinkedIn post dates; confirm) */
  {
    id: "sih",
    parentId: "btech",
    name: "Smart India Hackathon",
    org: "Government of India",
    service: "competitions",
    start: "2024-12",
    end: "2024-12",
    instant: true,
    markerLabel: "1st place",
    attributes: { result: "1st place" },
    bullets: [],
    events: [{ date: "2024-12", label: "1st place · Government of India" }],
    stack: [],
    links: [
      {
        label: "Grand finale post",
        url: "https://www.linkedin.com/posts/thergipt_sih2024-sihgrandfinale2024-rgipt-activity-7273711219620900864-60_V",
      },
    ],
  },
  {
    id: "sif-isro",
    parentId: "btech",
    name: "SIF ISRO Hackathon",
    org: "SIF · ISRO",
    service: "competitions",
    start: "2024-01",
    end: "2024-01",
    instant: true,
    markerLabel: "1st place",
    attributes: { result: "1st place", solution: "VR" },
    bullets: [],
    events: [{ date: "2024-01", label: "1st place · VR-based solution" }],
    stack: [],
    links: [
      { label: "Announcement", url: "https://www.linkedin.com/posts/hack2skill_congratulations-ugcPost-7156959127888388096-uFgN" },
    ],
  },

  /* 8–10 · projects */
  {
    id: "maintenance",
    parentId: "btech",
    name: "Multi-Agent Predictive Maintenance & Intelligent Service Logistics Platform",
    org: "Project",
    service: "projects",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { agents: "6", "RUL.R2": "0.77", forecast: "ARIMA" },
    bullets: [
      "Master orchestrator coordinating 6 autonomous agents for diagnostics, RUL prediction, demand forecasting and service management.",
      "End-to-end pipeline with data ingestion, automated failure alerts and intelligent service booking.",
    ],
    metrics: [
      { label: "RUL model R²", value: "0.77" },
      { label: "demand forecasting", value: "ARIMA" },
    ],
    stack: ["Python", "Scikit-learn"],
    links: [{ label: "Code", url: "https://github.com/Swayanshu18/Automotive-Predictive-Maintenance" }],
    systemFlowId: "predictive-maintenance",
  },
  {
    id: "crop",
    parentId: "btech",
    name: "Crop Health Analysis System",
    org: "Project",
    service: "projects",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { pest: "YOLO 95%", disease: "EfficientNet 98%", api: "FastAPI" },
    bullets: [
      "Multi-agent system coordinating diagnostics, forecasting and farmer engagement.",
      "Custom CCMT dataset with bounding-box annotations, augmentation, transfer learning and hyperparameter tuning.",
      "FastAPI REST APIs returning bounding boxes and diagnosis.",
    ],
    metrics: [
      { label: "YOLO pest localization", value: "95%" },
      { label: "EfficientNet disease classification", value: "98%" },
    ],
    stack: ["YOLO", "EfficientNet", "FastAPI", "Python"],
    links: [{ label: "Code", url: "https://github.com/Swayanshu18/Crop-Analysis-System" }],
    systemFlowId: "crop-health",
  },
  {
    id: "learning",
    parentId: "btech",
    name: "AI-Driven Adaptive Learning & Vocational Training Platform",
    org: "Project",
    service: "projects",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { agents: "procedural", training: "VR" },
    bullets: [
      "Adaptive learning framework mapping career paths, courses and vocational training from student questionnaires.",
      "Context-aware procedural agent with event detection and real-time, safety-aware guidance.",
      "Multilingual resources, VR practical training, assessments and progress tracking.",
    ],
    stack: ["Agentic AI", "VR"],
    links: [{ label: "Demo video", url: "https://www.youtube.com/watch?v=UhBiKgp1-5U" }],
    systemFlowId: "adaptive-learning",
  },

  /* 11 · Josys (still open) */
  {
    id: "josys",
    parentId: "btech",
    name: "Software Engineering Intern",
    org: "Josys",
    service: "industry",
    start: "2026-01",
    end: null,
    collapsed: true,
    childEvents: true,
    attributes: { org: "Josys", role: "SWE Intern", stack: "NestJS,Redis,MongoDB", impact: "2d→3h" },
    bullets: [
      "Enterprise MCP server and Agent Auth Hub.",
      "Agentic NL-to-SQL reporting platform on BigQuery.",
      "Semgrep + AI-driven PR security workflows.",
      "GCP analytics pipelines with Cloud SQL and BigQuery.",
    ],
    stack: ["NestJS", "TypeScript", "MongoDB", "Redis", "BigQuery", "Cloud SQL", "GCP", "Semgrep"],
    links: [{ label: "Josys", url: "https://josys.com/" }],
  },
  {
    id: "josys-mcp",
    parentId: "josys",
    name: "Enterprise MCP Server",
    org: "Josys",
    service: "industry",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { tools: "40+", clients: "Agent Hub,Claude,Cursor" },
    bullets: [
      "40+ enterprise tools exposed via Josys Open APIs.",
      "Used by internal Agent Hub agents and external AI assistants (Claude, Cursor).",
      "Shared tool discovery, schema validation and MCP annotations.",
    ],
    metrics: [{ label: "enterprise tools", value: "40+" }],
    stack: ["NestJS", "TypeScript", "Zod", "MCP"],
    systemFlowId: "mcp-server",
  },
  {
    id: "josys-auth",
    parentId: "josys",
    name: "Agent Auth Hub",
    org: "Josys",
    service: "industry",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { "source-of-truth": "MongoDB", cache: "Redis" },
    bullets: [
      "Centralized agent token validation, issuance, rotation and revocation.",
      "MongoDB as source of truth to prevent stale-cache authorization.",
    ],
    stack: ["MongoDB", "Redis"],
  },
  {
    id: "josys-nl2sql",
    parentId: "josys",
    name: "NL-to-SQL Reporting Platform",
    org: "Josys",
    service: "industry",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { tables: "90+", retrieval: "BM25+embeddings", impact: "2d→3h" },
    bullets: [
      "Agentic platform on BigQuery over 90+ warehouse tables.",
      "Hybrid BM25 + embedding retrieval.",
      "Used by GTM, CS and Product teams.",
    ],
    metrics: [{ label: "reporting turnaround", value: "2 business days → 2–3 hours" }],
    stack: ["BigQuery"],
    systemFlowId: "nl-to-sql",
  },
  {
    id: "josys-prsec",
    parentId: "josys",
    name: "AI-driven PR Security Workflows",
    org: "Josys",
    service: "industry",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { repos: "250+", sast: "Semgrep" },
    bullets: ["Semgrep SAST scanning + AI-driven vulnerability remediation in GitHub PRs."],
    metrics: [{ label: "repositories", value: "250+" }],
    stack: ["Semgrep"],
    systemFlowId: "pr-security",
  },
  {
    id: "josys-gcp",
    parentId: "josys",
    name: "GCP Analytics Pipelines",
    org: "Josys",
    service: "industry",
    start: "[DATE]",
    end: "[DATE]",
    attributes: { warehouse: "BigQuery", db: "Cloud SQL" },
    bullets: ["Cloud SQL and BigQuery pipelines enabling dashboard-driven business insights."],
    stack: ["Cloud SQL", "BigQuery", "GCP"],
  },
];

/** IIT KGP → SparkVR → IVE → Josys, highlighted from the root */
export const criticalPath = ["btech", "ubinet", "sparkvr", "ive", "josys"];

/** order of the skills lightboard; each lights up at the first span whose `stack` lists it */
export const traceSkills = [
  "Python", "TypeScript", "JavaScript", "NestJS", "Node.js", "FastAPI", "LangChain", "LangGraph",
  "MCP", "RAG", "FAISS", "ChromaDB", "MongoDB", "Redis", "PostgreSQL", "BigQuery", "Cloud SQL",
  "GCP", "AWS", "Docker", "Kubernetes", "Semgrep", "YOLO", "EfficientNet", "Scikit-learn",
  "Unity", "XR", "AR",
];

/** every UI string the trace view shows */
export const traceView = {
  title: "Where the request has *been*",
  kicker: "My career as one trace, Dec 2022 → now. Spans overlap because the work did.",
  /** "{count}" is replaced with the number of spans */
  header: [
    { key: "trace_id", value: "swayanshu-rout" },
    { key: "started", value: "Dec 2022" },
    { key: "duration", value: "ongoing" },
    { key: "spans", value: "{count}" },
    { key: "status", value: "200 OK" },
  ],
  errorsLine: "errors: 0 (a few retries along the way)",
  treeLabel: "Career trace, one span per role, paper, project or competition",
  treeColumn: "span",
  legendLabel: "Filter by service",
  hint: "hover a span · click for details · ↑ ↓ ← → to move, Enter to open",
  present: "present",
  ongoing: "ongoing",
  pending: "to be added",
  services: {
    education: "education",
    industry: "industry",
    research: "research",
    projects: "projects",
    competitions: "competitions",
  } satisfies Record<SpanService, string>,
  criticalPathLabel: "critical path",
  nowLabel: "now",
  replay: "Replay trace",
  viewChangelog: "View as changelog",
  viewTrace: "View as trace",
  details: {
    heading: "Span details",
    close: "Close",
    spanId: "span_id",
    parent: "parent",
    children: "Child spans",
    attributes: "Attributes",
    built: "What I built",
    metrics: "Metrics",
    events: "Events",
    stack: "Stack",
    links: "Links",
    coAuthors: "Co-authors",
    running: "System running",
  },
  skills: { heading: "Skills", firstSeen: "first seen", notYet: "not mapped to a span yet" },
};
