import { evidence, type Evidence } from "../facts";

export const MAX_JOB_CHARS = 8000;

type Entry = { term: string; group: string; aliases: string[]; evidenceIds?: string[] };

const supported: Entry[] = [
  { term: "TypeScript", group: "Languages", aliases: ["typescript"], evidenceIds: ["noon-stack", "storktech"] },
  { term: "JavaScript", group: "Languages", aliases: ["javascript", "ecmascript", "es6"], evidenceIds: ["storktech", "codebase"] },
  { term: "Python", group: "Languages", aliases: ["python"], evidenceIds: ["noon-stack", "noon-workforce-app"] },
  { term: "Rust", group: "Languages", aliases: ["rust"], evidenceIds: ["rustbridge"] },
  { term: "Swift", group: "Languages", aliases: ["swift"], evidenceIds: ["mac-hdmi-fix", "joyroom-volume"] },
  { term: "PHP", group: "Languages", aliases: ["php", "laravel"], evidenceIds: ["codebase", "bloodshare"] },
  { term: "C++", group: "Languages", aliases: ["c++"], evidenceIds: ["degree"] },
  { term: "SQL", group: "Languages", aliases: ["sql"], evidenceIds: ["siware-offline-llm", "bloodshare"] },
  { term: "React", group: "Frontend", aliases: ["react", "react.js", "reactjs"], evidenceIds: ["noon-workforce-app", "siware-offline-llm", "storktech"] },
  { term: "Next.js", group: "Frontend", aliases: ["next.js", "nextjs", "app router", "server-side rendering", "ssr"], evidenceIds: ["noon-workforce-app", "noon-issue-routing"] },
  { term: "Tailwind CSS", group: "Frontend", aliases: ["tailwind"], evidenceIds: ["codebase"] },
  { term: "Accessibility and responsive UI", group: "Frontend", aliases: ["accessibility", "wcag", "responsive", "aria"], evidenceIds: ["eh-aast-portal"] },
  { term: "React Native and Expo", group: "Mobile", aliases: ["react native", "react-native", "expo"], evidenceIds: ["noon-workforce-app", "noon-android-sso", "noon-issue-routing"] },
  { term: "Cross-platform mobile delivery", group: "Mobile", aliases: ["mobile app", "cross-platform", "cross platform", "android", "app store", "play store"], evidenceIds: ["noon-workforce-app", "noon-android-sso", "noon-build-time"] },
  { term: "Arabic and English product work", group: "Mobile", aliases: ["arabic", "localization", "localisation", "i18n", "rtl", "bilingual"], evidenceIds: ["noon-workforce-app"] },
  { term: "FastAPI", group: "Backend", aliases: ["fastapi"], evidenceIds: ["noon-workforce-app", "noon-stack", "noon-issue-routing"] },
  { term: "NestJS", group: "Backend", aliases: ["nestjs", "nest.js"], evidenceIds: ["storktech"] },
  { term: "Node.js", group: "Backend", aliases: ["node.js", "nodejs"], evidenceIds: ["siware-offline-llm", "storktech"] },
  { term: "PostgreSQL", group: "Backend", aliases: ["postgres", "postgresql"], evidenceIds: ["siware-offline-llm"] },
  { term: "REST API design", group: "Backend", aliases: ["rest", "restful", "api design"], evidenceIds: ["noon-workforce-app", "storktech", "noon-issue-routing"] },
  { term: "Event-driven services", group: "Backend", aliases: ["event-driven", "event driven", "message queue", "queue worker", "async worker"], evidenceIds: ["storktech"] },
  { term: "BigQuery", group: "Data", aliases: ["bigquery"], evidenceIds: ["noon-stack"] },
  { term: "Rust and Swift systems tooling", group: "Systems", aliases: ["systems programming", "low-level", "device driver", "usb", "coreaudio"], evidenceIds: ["rustbridge", "mac-hdmi-fix", "joyroom-volume"] },
  { term: "Performance profiling and build optimisation", group: "Delivery", aliases: ["performance", "optimization", "optimisation", "profiling", "latency", "scalability"], evidenceIds: ["noon-build-time"] },
  { term: "Google Cloud", group: "Cloud", aliases: ["google cloud", "gcp", "cloud build", "secret manager", "cloud storage"], evidenceIds: ["noon-build-time", "noon-pipeline-security", "noon-stack"] },
  { term: "AWS", group: "Cloud", aliases: ["aws", "amazon web services"], evidenceIds: ["aws-ccp"] },
  { term: "Docker", group: "Cloud", aliases: ["docker", "containeris", "containeriz"], evidenceIds: ["noon-stack", "homelab"] },
  { term: "CI/CD", group: "Cloud", aliases: ["ci/cd", "ci cd", "continuous integration", "continuous delivery", "build pipeline"], evidenceIds: ["noon-build-time", "noon-pipeline-security"] },
  { term: "Linux and shell", group: "Systems", aliases: ["linux", "unix", "bash", "shell scripting", "ubuntu", "debian"], evidenceIds: ["homelab", "mac-hdmi-fix", "cyberops"] },
  { term: "TLS, DNS and reverse proxying", group: "Systems", aliases: ["tls", "ssl", "dns", "reverse proxy", "nginx", "caddy", "certificate"], evidenceIds: ["homelab"] },
  { term: "Self-hosted infrastructure", group: "Systems", aliases: ["self-hosted", "self hosted", "home lab", "homelab", "on-premise", "on premise", "offline deployment"], evidenceIds: ["homelab", "siware-offline-llm"] },
  { term: "Authentication and SSO", group: "Security", aliases: ["oauth", "jwt", "sso", "single sign-on", "openid", "authentication", "identity provider"], evidenceIds: ["noon-android-sso", "storktech"] },
  { term: "Authorization and RBAC", group: "Security", aliases: ["rbac", "authorization", "authorisation", "access control", "permissions", "multi-tenant", "tenant isolation"], evidenceIds: ["noon-rbac"] },
  { term: "Application security and OWASP", group: "Security", aliases: ["application security", "appsec", "owasp", "secure coding", "secure sdlc", "product security", "vulnerability"], evidenceIds: ["sws-curriculum", "eh-aast-labs", "noon-pipeline-security"] },
  { term: "Penetration testing and ethical hacking", group: "Security", aliases: ["penetration testing", "pentest", "pen test", "ethical hacking", "offensive security", "ctf"], evidenceIds: ["eh-aast-labs", "teaching-span"] },
  { term: "Secret and dependency scanning", group: "Security", aliases: ["gitleaks", "secret scanning", "dependency scanning", "software composition", "supply chain security", "sca"], evidenceIds: ["noon-pipeline-security"] },
  { term: "SOC and endpoint security exposure", group: "Security", aliases: ["soc", "security operations", "endpoint security", "threat analysis", "blue team", "security monitoring"], evidenceIds: ["nbe", "cyberops"] },
  { term: "Active Directory", group: "Security", aliases: ["active directory", "ldap"], evidenceIds: ["nbe"] },
  { term: "Automated testing", group: "Quality", aliases: ["jest", "playwright", "pytest", "vitest", "unit test", "integration test", "end-to-end test", "e2e", "test coverage", "automated test"], evidenceIds: ["noon-pipeline-security"] },
  { term: "LLM and applied AI integration", group: "AI", aliases: ["llm", "large language model", "generative ai", "genai", "gpt", "prompt", "rag", "retrieval augmented"], evidenceIds: ["siware-offline-llm"] },
  { term: "Machine learning adjacency", group: "AI", aliases: ["machine learning", "forecasting", "predictive model"], evidenceIds: ["bloodshare"] },
  { term: "Teaching, mentoring and enablement", group: "Delivery", aliases: ["mentor", "teaching", "training", "workshop", "enablement", "knowledge sharing", "documentation"], evidenceIds: ["teaching-span", "sws-curriculum", "gdsc"] },
  { term: "Agile delivery with Jira", group: "Delivery", aliases: ["agile", "scrum", "sprint", "jira", "kanban"], evidenceIds: ["storktech", "siware-workflow"] },
  { term: "Algorithms and problem solving", group: "Foundations", aliases: ["algorithm", "data structures", "competitive programming", "leetcode", "codeforces"], evidenceIds: ["ecpc", "degree"] },
  { term: "Computer science degree", group: "Foundations", aliases: ["computer science degree", "bachelor", "b.sc", "bsc", "msc", "master's degree", "gpa"], evidenceIds: ["degree"] },
  { term: "Blockchain", group: "Foundations", aliases: ["blockchain", "distributed ledger"], evidenceIds: ["bloodshare"] },
];

const unsupported: Entry[] = [
  { term: "Infrastructure as code", group: "Unsupported", aliases: ["terraform", "pulumi", "cloudformation", "ansible", "infrastructure as code"] },
  { term: "Go", group: "Unsupported", aliases: ["golang", "go lang"] },
  { term: "Java and the JVM", group: "Unsupported", aliases: ["java", "spring boot", "jvm"] },
  { term: "Kotlin and native Android", group: "Unsupported", aliases: ["kotlin", "jetpack compose"] },
  { term: "Native iOS", group: "Unsupported", aliases: ["swiftui", "uikit", "xcode project"] },
  { term: "C# and .NET", group: "Unsupported", aliases: ["c#", ".net", "dotnet", "asp.net"] },
  { term: "Ruby", group: "Unsupported", aliases: ["ruby", "ruby on rails"] },
  { term: "Scala or Elixir", group: "Unsupported", aliases: ["scala", "elixir", "erlang"] },
  { term: "Flutter and Dart", group: "Unsupported", aliases: ["flutter", "dart"] },
  { term: "Vue, Angular or Svelte", group: "Unsupported", aliases: ["vue", "angular", "svelte"] },
  { term: "GraphQL", group: "Unsupported", aliases: ["graphql", "apollo server"] },
  { term: "Kafka and streaming platforms", group: "Unsupported", aliases: ["kafka", "rabbitmq", "pulsar", "kinesis"] },
  { term: "Spark, Airflow and the data warehouse stack", group: "Unsupported", aliases: ["spark", "hadoop", "airflow", "snowflake", "databricks", "dbt"] },
  { term: "ML engineering frameworks", group: "Unsupported", aliases: ["pytorch", "tensorflow", "mlops", "model training", "fine-tuning", "fine tuning"] },
  { term: "Site reliability and on-call ownership", group: "Unsupported", aliases: ["site reliability", "sre", "on-call", "on call", "pagerduty", "error budget"] },
  { term: "Offensive security certification", group: "Unsupported", aliases: ["oscp", "cissp", "ceh certified", "gpen", "crest"] },
  { term: "Reverse engineering and malware analysis", group: "Unsupported", aliases: ["reverse engineering", "malware analysis", "ghidra", "ida pro", "binary exploitation"] },
  { term: "Cloud security certification at associate level or above", group: "Unsupported", aliases: ["solutions architect associate", "security specialty", "azure security", "ccsp"] },
  { term: "Azure", group: "Unsupported", aliases: ["azure", "microsoft cloud"] },
  { term: "Salesforce, SAP or ServiceNow", group: "Unsupported", aliases: ["salesforce", "sap ", "servicenow"] },
  { term: "Published research", group: "Unsupported", aliases: ["publication", "peer-reviewed", "peer reviewed", "phd", "research paper"] },
  { term: "On-site or customer-site deployment engagements", group: "Unsupported", aliases: ["customer site", "customer-site", "client site", "client-site", "on-site deployment", "onsite deployment", "on site with customers"] },
  { term: "Security clearance", group: "Unsupported", aliases: ["security clearance", "ts/sci", "clearance required"] },
];

const escape = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const matchers: ReadonlyArray<{ entry: Entry; pattern: RegExp; supported: boolean }> = [
  ...supported.map((entry) => ({ entry, supported: true })),
  ...unsupported.map((entry) => ({ entry, supported: false })),
].map(({ entry, supported: isSupported }) => ({
  entry,
  supported: isSupported,
  pattern: new RegExp(`(?<![a-z0-9])(?:${entry.aliases.map(escape).join("|")})(?![a-z0-9])`),
}));

const byId = new Map(evidence.map((item) => [item.id, item]));

export const evidenceFor = (ids: readonly string[]): Evidence[] =>
  ids.flatMap((id) => {
    const found = byId.get(id);
    return found ? [found] : [];
  });

export type Match = { term: string; group: string; evidence: Evidence[] };

export type OfflineMatch = {
  matched: Match[];
  unmatched: Array<{ term: string }>;
  truncated: boolean;
  recognisedNothing: boolean;
};

export function matchJobDescription(raw: string): OfflineMatch {
  const truncated = raw.length > MAX_JOB_CHARS;
  const text = (truncated ? raw.slice(0, MAX_JOB_CHARS) : raw).toLowerCase();

  const matched: Match[] = [];
  const unmatchedTerms: Array<{ term: string }> = [];

  for (const { entry, pattern, supported: isSupported } of matchers) {
    if (!pattern.test(text)) continue;
    if (isSupported) {
      matched.push({ term: entry.term, group: entry.group, evidence: evidenceFor(entry.evidenceIds ?? []) });
    } else {
      unmatchedTerms.push({ term: entry.term });
    }
  }

  return {
    matched,
    unmatched: unmatchedTerms,
    truncated,
    recognisedNothing: matched.length === 0 && unmatchedTerms.length === 0,
  };
}

export const groupMatches = (matches: readonly Match[]): Array<[string, Match[]]> => {
  const groups = new Map<string, Match[]>();
  for (const match of matches) {
    const bucket = groups.get(match.group);
    if (bucket) bucket.push(match);
    else groups.set(match.group, [match]);
  }
  return [...groups];
};
