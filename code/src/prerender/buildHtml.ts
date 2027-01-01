import { SITE_CONSTANTS } from "../data/siteConstants";
import { projects, education, pmWorkflow, type ProjectEntry } from "../data/portfolio";
import {
  artifacts,
  complianceShieldPrd,
  riceTeardown,
  computeRiceScore,
} from "../data/artifacts";
import { STATUS_META, type GstMatchStatus } from "../data/complianceShieldSample";

export interface PrerenderedPage {
  route: string;
  outFile: string;
  title: string;
  description: string;
  canonicalUrl: string;
  noIndex?: boolean;
  jsonLd: Record<string, unknown>[];
  bodyHtml: string;
}

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const ORIGIN = SITE_CONSTANTS.canonicalOrigin;

function navHtml(): string {
  return `<header>
    <p><strong><a href="/">${esc(SITE_CONSTANTS.name)}</a></strong> — ${esc(SITE_CONSTANTS.title)}</p>
    <nav aria-label="Primary">
      <a href="/">Home</a> |
      <a href="/experience">Journey</a> |
      <a href="/projects">Projects</a> |
      <a href="/artifacts">Artifacts</a> |
      <a href="/contact">Contact</a> |
      <a href="/privacy">Privacy</a> |
      <a href="/llms.txt">llms.txt</a>
    </nav>
  </header>`;
}

function footerHtml(): string {
  return `<footer>
    <hr />
    <address>
      ${esc(SITE_CONSTANTS.name)} · ${esc(SITE_CONSTANTS.locationWorkMode)} ·
      Email: <a href="mailto:${esc(SITE_CONSTANTS.email)}">${esc(SITE_CONSTANTS.email)}</a> ·
      Phone: <a href="${esc(SITE_CONSTANTS.phoneHref)}">${esc(SITE_CONSTANTS.phone)}</a> ·
      <a href="${esc(SITE_CONSTANTS.githubUrl)}">GitHub</a> ·
      <a href="${esc(SITE_CONSTANTS.linkedinUrl)}">LinkedIn</a> ·
      <a href="/privacy">Privacy Policy</a> ·
      <a href="/llms.txt">Machine-readable summary (llms.txt)</a>
    </address>
  </footer>`;
}

function wrapPage(innerMain: string): string {
  return `<div class="static-shell">${navHtml()}<main>${innerMain}</main>${footerHtml()}</div>`;
}

function personJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONSTANTS.name,
    jobTitle: SITE_CONSTANTS.title,
    description: SITE_CONSTANTS.summary,
    url: `${ORIGIN}/`,
    mainEntityOfPage: `${ORIGIN}/`,
    email: `mailto:${SITE_CONSTANTS.email}`,
    telephone: SITE_CONSTANTS.phone.replace(/\s+/g, "-"),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: SITE_CONSTANTS.educationPrimary.institution,
      },
      {
        "@type": "HighSchool",
        name: SITE_CONSTANTS.educationSecondary.institution,
      },
    ],
    knowsAbout: [
      "Product Requirements Documents (PRDs)",
      "RICE & MoSCoW Prioritization",
      "User Discovery & Workflow Mapping",
      "B2B FinTech & GST Reconciliation",
      "TypeScript",
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Firebase",
      "Rapid Prototyping",
    ],
    sameAs: [
      SITE_CONSTANTS.githubUrl,
      SITE_CONSTANTS.linkedinUrl,
      "https://complianceshield.cloud.run",
      "https://squadx-alpha.vercel.app",
      "https://grovize.in/",
    ],
  };
}

function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${ORIGIN}${item.path}`,
    })),
  };
}

function renderFlowList(label: string, steps: ProjectEntry["userFlow"]): string {
  return `<h3>${esc(label)}</h3><ol>${steps
    .map((s) => `<li><strong>${esc(s.label)}:</strong> ${esc(s.sublabel)}</li>`)
    .join("")}</ol>`;
}

function renderProjectCaseStudySections(project: ProjectEntry): string {
  const cs = project.caseStudy;
  return `
    <section>
      <h2>Problem &amp; Target Persona</h2>
      <dl>
        <dt>Target User</dt><dd>${esc(cs.problemAndPersona.targetUser)}</dd>
        <dt>Workflow Pain</dt><dd>${esc(cs.problemAndPersona.workflowPain)}</dd>
        <dt>Cost of Inaction</dt><dd>${esc(cs.problemAndPersona.costOfInaction)}</dd>
      </dl>
    </section>
    <section>
      <h2>Constraints &amp; Trade-offs (v1 vs. v2)</h2>
      <ul>${cs.constraintsAndTradeoffs
        .map(
          (c) =>
            `<li><strong>[${esc(c.scope)}] ${esc(c.item)}:</strong> ${esc(c.rationale)}</li>`
        )
        .join("")}</ul>
    </section>
    <section>
      <h2>Hypotheses &amp; Product Decisions</h2>
      <ul>${cs.hypothesesAndDecisions
        .map((h) => `<li><strong>${esc(h.bet)}:</strong> ${esc(h.rationale)}</li>`)
        .join("")}</ul>
    </section>
    <section>
      <h2>Metrics &amp; Outcomes</h2>
      <table>
        <thead><tr><th>Metric</th><th>Value</th><th>Source</th><th>Context</th></tr></thead>
        <tbody>${cs.metricsAndOutcomes
          .map(
            (m) =>
              `<tr><td>${esc(m.label)}</td><td>${esc(m.value)}</td><td>${esc(
                m.source
              )}</td><td>${esc(m.note)}</td></tr>`
          )
          .join("")}</tbody>
      </table>
    </section>
    <section>
      <h2>${esc(cs.nextStepsOrPostMortem.statusLabel)}</h2>
      <p>${esc(cs.nextStepsOrPostMortem.summary)}</p>
      <ul>${cs.nextStepsOrPostMortem.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    </section>
    <section>
      <h2>User Flow &amp; Architecture</h2>
      ${renderFlowList("User Flow", project.userFlow)}
      ${renderFlowList("System Architecture", project.architecture)}
    </section>`;
}

export function buildAllPrerenderPages(): PrerenderedPage[] {
  const pages: PrerenderedPage[] = [];

  // 1. HOME (/)
  const homeBody = wrapPage(`
    <section>
      <h1>${esc(SITE_CONSTANTS.name)} — ${esc(SITE_CONSTANTS.title)}</h1>
      <p>${esc(SITE_CONSTANTS.title)} — Turning messy B2B workflows into shipped 0→1 products. ${esc(
        SITE_CONSTANTS.summary
      )}</p>
      <p><a href="/projects">Read Case Studies</a> · <a href="/artifacts">Open PM Artifacts</a></p>
    </section>
    <section>
      <h2>About</h2>
      <p>B.Tech IT undergrad at ${esc(
        SITE_CONSTANTS.educationPrimary.institution
      )}, building software across messy B2B workflows and 0→1 products. Based in ${esc(
        SITE_CONSTANTS.locationWorkMode
      )}.</p>
      <ul>
        <li>Focus: 0→1 B2B workflows, PRDs, prioritization &amp; shipped MVPs</li>
        <li>Education: ${esc(SITE_CONSTANTS.educationPrimary.degree)} — ${esc(
          SITE_CONSTANTS.educationPrimary.institution
        )}</li>
        <li>Based in: ${esc(SITE_CONSTANTS.locationWorkMode)}</li>
      </ul>
    </section>
    <section>
      <h2>Selected Work</h2>
      ${projects
        .map(
          (p) => `<article>
        <h3><a href="${esc(p.caseStudyPath)}">${esc(p.title)}</a>${
            p.badge ? ` — ${esc(p.badge)}` : ""
          }</h3>
        <p>${esc(p.category)} · Stack: ${esc(p.stack)}</p>
        <p>${esc(p.summary)}</p>
        <p>Live site: <a href="${esc(p.url)}">${esc(p.url)}</a> · Case study: <a href="${esc(
            p.caseStudyPath
          )}">${esc(p.caseStudyPath)}</a></p>
      </article>`
        )
        .join("")}
    </section>
    <section>
      <h2>PM Artifacts</h2>
      <ul>
        ${artifacts
          .map(
            (a) =>
              `<li><a href="/artifacts/${esc(a.slug)}"><strong>${esc(
                a.title
              )}</strong></a> (${esc(a.type)}, ${esc(a.version)}) — ${esc(a.summary)}</li>`
          )
          .join("")}
      </ul>
    </section>
    <section>
      <h2>How I Work (Discovery → PRD → Prototype → Measure &amp; Iterate)</h2>
      <ol>
        ${pmWorkflow
          .map(
            (w) =>
              `<li><strong>${esc(w.stage)} — ${esc(w.tagline)}:</strong> ${esc(
                w.description
              )} Proof: <a href="${esc(w.proofPath)}">${esc(w.proofLabel)}</a></li>`
          )
          .join("")}
      </ol>
    </section>
    <section>
      <h2>Education</h2>
      <ul>
        ${education
          .map(
            (ed) =>
              `<li><strong>${esc(ed.degree)}</strong> — ${esc(ed.institution)} (${esc(
                ed.duration
              )})</li>`
          )
          .join("")}
      </ul>
    </section>
    <section>
      <h2>Frequently Asked Questions</h2>
      <h3>What projects are live right now?</h3>
      <p>Compliance Shield (GST reconciliation &amp; ITC protection) and Squad X (real-time team player auction platform) are live. GroVize is preserved as a structured post-mortem case study.</p>
      <h3>How does Yash approach building products?</h3>
      <p>Discovery interviews first, scoped PRDs with explicit non-goals and RICE scoring, fast working prototypes, and honest separation between real and simulated metrics.</p>
    </section>
  `);

  pages.push({
    route: "/",
    outFile: "index.html",
    title: `${SITE_CONSTANTS.name} — ${SITE_CONSTANTS.title}`,
    description:
      "Portfolio of Yash Mishra — Builder & Engineer turning messy B2B workflows into shipped 0→1 products: Compliance Shield, Squad X, GroVize post-mortem, PRDs, and RICE matrix.",
    canonicalUrl: `${ORIGIN}/`,
    jsonLd: [personJsonLd()],
    bodyHtml: homeBody,
  });

  // 2. JOURNEY (/experience)
  pages.push({
    route: "/experience",
    outFile: "experience/index.html",
    title: `Journey — Squad X, GroVize & Experience | ${SITE_CONSTANTS.name}`,
    description:
      "Follow Yash Mishra's journey from launching Squad X and documenting the GroVize post-mortem to competitive cricket and state-level Taekwondo discipline.",
    canonicalUrl: `${ORIGIN}/experience`,
    jsonLd: [
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Journey", path: "/experience" },
      ]),
    ],
    bodyHtml: wrapPage(`
      <section>
        <h1>Journey — Building products from first conversation to launch</h1>
        <p>Timeline of shipped products, market discovery, post-mortem learnings, and competitive sports discipline.</p>
      </section>
      <section>
        <h2>Timeline</h2>
        <article>
          <h3>01 · Squad X — Real-Time Sports Auction Platform</h3>
          <p>Solved bloated Excel draft sheets using code-based rooms (host creates account; owners and spectators join with 0 login) and a synchronized 1–2–3 resettable countdown bidding engine. ~150 opening-day clicks. Live at <a href="https://squadx-alpha.vercel.app">squadx-alpha.vercel.app</a>.</p>
        </article>
        <article>
          <h3>02 · GroVize (Post-Mortem Archive) — Discovery, Merchant MVP, Mart &amp; Website</h3>
          <p>Conducted 30+ in-person interviews with Kirana store owners and cafe operators, shipped the Merchant MVP in under 60 days, prototyped GroVize Mart, and published grovize.in. GroVize did not reach sustainable counter-level retention and is preserved as an honest post-mortem on switching costs and two-sided cold starts.</p>
        </article>
        <article>
          <h3>03 · Sports Leadership &amp; Discipline</h3>
          <ul>
            <li>Cricket: Gold at KITE Inter-College Tournament (Raan'26); Player of the Tournament &amp; Best Bowler at AKGEC Fit-India Tournament (2025); 3× Man of the Match (Inter-School, 2023); 100+ local tournaments played (2022–2024).</li>
            <li>Martial Arts: State-level Taekwondo athlete representing Lucknow (Dan 1 belt).</li>
          </ul>
        </article>
      </section>
    `),
  });

  // 3. PROJECTS INDEX (/projects)
  pages.push({
    route: "/projects",
    outFile: "projects/index.html",
    title: `Projects — Compliance Shield, Squad X & GroVize | ${SITE_CONSTANTS.name}`,
    description:
      "Explore shipped products and case studies by Yash Mishra: Compliance Shield, Squad X, and the GroVize post-mortem archive.",
    canonicalUrl: `${ORIGIN}/projects`,
    jsonLd: [
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
      ]),
    ],
    bodyHtml: wrapPage(`
      <section>
        <h1>Projects — Products shipped and systems documented</h1>
        <p>From B2B GST reconciliation and real-time sports draft rooms to hyperlocal retail post-mortems.</p>
      </section>
      ${projects
        .map(
          (p) => `<article>
        <h2><a href="${esc(p.caseStudyPath)}">${esc(p.title)}</a></h2>
        <p><strong>${esc(p.category)}</strong>${p.badge ? ` · ${esc(p.badge)}` : ""}</p>
        <p>Stack: ${esc(p.stack)}</p>
        ${p.description.map((d) => `<p>${esc(d)}</p>`).join("")}
        <p>Live URL: <a href="${esc(p.url)}">${esc(p.url)}</a> · Full case study: <a href="${esc(
            p.caseStudyPath
          )}">${esc(p.caseStudyPath)}</a></p>
      </article>`
        )
        .join("")}
      <section>
        <h2>How I Work (Discovery → PRD → Prototype → Measure &amp; Iterate)</h2>
        <ol>${pmWorkflow
          .map(
            (w) =>
              `<li><strong>${esc(w.stage)}:</strong> ${esc(w.description)} (<a href="${esc(
                w.proofPath
              )}">${esc(w.proofLabel)}</a>)</li>`
          )
          .join("")}</ol>
      </section>
    `),
  });

  // 4. PROJECT CASE STUDIES (/projects/*)
  for (const project of projects) {
    const isCs = project.slug === "compliance-shield";
    const statusTable = isCs
      ? `<section>
          <h2>5 Deterministic GST Reconciliation Statuses</h2>
          <table>
            <thead><tr><th>Status</th><th>Description</th><th>Tag</th></tr></thead>
            <tbody>${(Object.keys(STATUS_META) as GstMatchStatus[])
              .map(
                (key) =>
                  `<tr><td>${esc(STATUS_META[key].label)}</td><td>${esc(
                    STATUS_META[key].description
                  )}</td><td>${esc(STATUS_META[key].shortTag)}</td></tr>`
              )
              .join("")}</tbody>
          </table>
          <p>Related deliverables: <a href="/artifacts/compliance-shield-v2-prd">Compliance Shield v2 PRD</a> · <a href="/artifacts/rice-prioritization-teardown">RICE Prioritization Matrix</a></p>
        </section>`
      : "";

    pages.push({
      route: project.caseStudyPath,
      outFile: `${project.caseStudyPath.replace(/^\//, "")}/index.html`,
      title: `${project.title} — Case Study | ${SITE_CONSTANTS.name}`,
      description: project.summary,
      canonicalUrl: `${ORIGIN}${project.caseStudyPath}`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: project.title,
          applicationCategory: isCs ? "BusinessApplication" : "WebApplication",
          operatingSystem: "Web",
          url: project.url,
          description: project.summary,
          author: { "@type": "Person", name: SITE_CONSTANTS.name },
        },
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: project.caseStudyPath },
        ]),
      ],
      bodyHtml: wrapPage(`
        <article>
          <h1>${esc(project.title)}</h1>
          <p><strong>${esc(project.category)}</strong>${
            project.badge ? ` · ${esc(project.badge)}` : ""
          }</p>
          <p>${esc(project.summary)}</p>
          ${project.description.map((d) => `<p>${esc(d)}</p>`).join("")}
          <p>Live site: <a href="${esc(project.url)}">${esc(project.url)}</a> · Stack: ${esc(
            project.stack
          )}</p>
          ${statusTable}
          ${renderProjectCaseStudySections(project)}
        </article>
      `),
    });
  }

  // 5. ARTIFACTS INDEX (/artifacts)
  pages.push({
    route: "/artifacts",
    outFile: "artifacts/index.html",
    title: `PM Artifacts — PRDs, Teardowns & RICE Matrix | ${SITE_CONSTANTS.name}`,
    description:
      "Structured Product Management deliverables: Compliance Shield v2 PRD, competitive workflow teardown, and transparent RICE prioritization matrix with print-to-PDF support.",
    canonicalUrl: `${ORIGIN}/artifacts`,
    jsonLd: [
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Artifacts", path: "/artifacts" },
      ]),
    ],
    bodyHtml: wrapPage(`
      <section>
        <h1>PM Artifacts — Working Documents</h1>
        <p>Concrete deliverables with explicit non-goals, edge cases, transparent scoring formulas, copy-link anchors, Markdown view, and print-to-PDF formatting.</p>
      </section>
      ${artifacts
        .map(
          (a) => `<article>
        <h2><a href="/artifacts/${esc(a.slug)}">${esc(a.title)}</a></h2>
        <p><strong>${esc(a.type)}</strong> · ${esc(a.version)} · ${esc(a.status)} · ${esc(
            a.readingTime
          )}</p>
        <p>${esc(a.subtitle)}</p>
        <p>${esc(a.summary)}</p>
        <p><a href="/artifacts/${esc(a.slug)}">Read full deliverable</a></p>
      </article>`
        )
        .join("")}
    `),
  });

  // 6. ARTIFACT: Compliance Shield v2 PRD
  pages.push({
    route: "/artifacts/compliance-shield-v2-prd",
    outFile: "artifacts/compliance-shield-v2-prd/index.html",
    title: `Compliance Shield v2 — PRD | ${SITE_CONSTANTS.name}`,
    description: artifacts[0].summary,
    canonicalUrl: `${ORIGIN}/artifacts/compliance-shield-v2-prd`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: complianceShieldPrd.meta.owner + " — " + artifacts[0].title,
        description: artifacts[0].summary,
        author: { "@type": "Person", name: SITE_CONSTANTS.name },
        url: `${ORIGIN}/artifacts/compliance-shield-v2-prd`,
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Artifacts", path: "/artifacts" },
        { name: "Compliance Shield v2 PRD", path: "/artifacts/compliance-shield-v2-prd" },
      ]),
    ],
    bodyHtml: wrapPage(`
      <article>
        <h1>${esc(artifacts[0].title)}</h1>
        <p>Owner: ${esc(complianceShieldPrd.meta.owner)} · Version: ${esc(
          complianceShieldPrd.meta.version
        )} · Status: ${esc(complianceShieldPrd.meta.status)} · Target: ${esc(
          complianceShieldPrd.meta.targetWindow
        )}</p>
        <section>
          <h2>01. Executive Summary</h2>
          ${complianceShieldPrd.executiveSummary.map((p) => `<p>${esc(p)}</p>`).join("")}
        </section>
        <section>
          <h2>02. Problem Statement</h2>
          <p>${esc(complianceShieldPrd.problemStatement.summary)}</p>
          <dl>
            <dt>Target Persona</dt><dd>${esc(complianceShieldPrd.problemStatement.persona)}</dd>
            <dt>Workflow Pain</dt><dd>${esc(complianceShieldPrd.problemStatement.workflowPain)}</dd>
            <dt>Cost of Inaction</dt><dd>${esc(complianceShieldPrd.problemStatement.costOfInaction)}</dd>
          </dl>
        </section>
        <section>
          <h2>03. Goals &amp; Non-Goals</h2>
          <h3>Goals</h3>
          <ul>${complianceShieldPrd.goals.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>
          <h3>Non-Goals</h3>
          <ul>${complianceShieldPrd.nonGoals.map((ng) => `<li>${esc(ng)}</li>`).join("")}</ul>
        </section>
        <section>
          <h2>04. User Stories &amp; Acceptance Criteria</h2>
          ${complianceShieldPrd.userStories
            .map(
              (s) => `<article>
            <h3>${esc(s.id)} (${esc(s.priority)}) — ${esc(s.persona)}</h3>
            <p>${esc(s.story)}</p>
            <ul>${s.acceptanceCriteria.map((ac) => `<li>${esc(ac)}</li>`).join("")}</ul>
          </article>`
            )
            .join("")}
        </section>
        <section>
          <h2>05. Functional Scope</h2>
          <ul>${complianceShieldPrd.functionalScope
            .map((f) => `<li><strong>${esc(f.title)} (${esc(f.tag)}):</strong> ${esc(f.details)}</li>`)
            .join("")}</ul>
        </section>
        <section>
          <h2>06. Edge Cases &amp; Failure Modes</h2>
          <table>
            <thead><tr><th>Scenario</th><th>Risk</th><th>System Behavior</th><th>Fallback</th></tr></thead>
            <tbody>${complianceShieldPrd.edgeCases
              .map(
                (e) =>
                  `<tr><td>${esc(e.scenario)}</td><td>${esc(e.risk)}</td><td>${esc(
                    e.systemBehavior
                  )}</td><td>${esc(e.fallback)}</td></tr>`
              )
              .join("")}</tbody>
          </table>
        </section>
        <section>
          <h2>07. Success Metrics &amp; Guardrails</h2>
          <table>
            <thead><tr><th>Category</th><th>Metric</th><th>Target</th><th>Measurement</th></tr></thead>
            <tbody>${complianceShieldPrd.successMetrics
              .map(
                (m) =>
                  `<tr><td>${esc(m.category)}</td><td>${esc(m.metric)}</td><td>${esc(
                    m.target
                  )}</td><td>${esc(m.measurement)}</td></tr>`
              )
              .join("")}</tbody>
          </table>
        </section>
        <section>
          <h2>08. Phased Rollout Plan</h2>
          ${complianceShieldPrd.rolloutPlan
            .map(
              (r) => `<article>
            <h3>${esc(r.phase)} (${esc(r.window)})</h3>
            <p><strong>Audience:</strong> ${esc(r.audience)}</p>
            <ul>${r.goals.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>
            <p><strong>Exit Criteria:</strong> ${esc(r.exitCriteria)}</p>
          </article>`
            )
            .join("")}
        </section>
        <section>
          <h2>09. Open Questions</h2>
          <ul>${complianceShieldPrd.openQuestions
            .map(
              (q) =>
                `<li><strong>${esc(q.question)}</strong> — ${esc(q.owner)} (${esc(
                  q.decisionNeededBy
                )})</li>`
            )
            .join("")}</ul>
        </section>
      </article>
    `),
  });

  // 7. ARTIFACT: RICE Prioritization Matrix & Teardown
  const sortedRice = [...riceTeardown.riceItems].sort(
    (a, b) => computeRiceScore(b) - computeRiceScore(a)
  );
  pages.push({
    route: "/artifacts/rice-prioritization-teardown",
    outFile: "artifacts/rice-prioritization-teardown/index.html",
    title: `Product Teardown & RICE Prioritization Matrix | ${SITE_CONSTANTS.name}`,
    description: artifacts[1].summary,
    canonicalUrl: `${ORIGIN}/artifacts/rice-prioritization-teardown`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: artifacts[1].title,
        description: artifacts[1].summary,
        author: { "@type": "Person", name: SITE_CONSTANTS.name },
        url: `${ORIGIN}/artifacts/rice-prioritization-teardown`,
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Artifacts", path: "/artifacts" },
        { name: "RICE Matrix & Teardown", path: "/artifacts/rice-prioritization-teardown" },
      ]),
    ],
    bodyHtml: wrapPage(`
      <article>
        <h1>${esc(artifacts[1].title)}</h1>
        <p>${esc(artifacts[1].subtitle)}</p>
        <p><strong>Formula:</strong> ${esc(riceTeardown.scoringFormula)} — ${esc(
          riceTeardown.scoringNote
        )}</p>
        <section>
          <h2>01. Teardown Context</h2>
          ${riceTeardown.teardownContext.map((p) => `<p>${esc(p)}</p>`).join("")}
        </section>
        <section>
          <h2>02. Strengths &amp; Friction Found</h2>
          <ul>${riceTeardown.strengthsAndGaps
            .map(
              (s) =>
                `<li><strong>${esc(s.kind)} — ${esc(s.area)}:</strong> ${esc(s.finding)}</li>`
            )
            .join("")}</ul>
        </section>
        <section>
          <h2>03. Workflow Comparison</h2>
          <table>
            <thead><tr><th>Dimension</th><th>Manual Excel</th><th>ERP Plugin</th><th>Enterprise GSP</th><th>Compliance Shield</th></tr></thead>
            <tbody>${riceTeardown.competitiveMatrix
              .map(
                (r) =>
                  `<tr><td>${esc(r.dimension)}</td><td>${esc(r.manualExcel)}</td><td>${esc(
                    r.legacyErpPlugin
                  )}</td><td>${esc(r.enterpriseGsp)}</td><td>${esc(
                    r.complianceShield
                  )}</td></tr>`
              )
              .join("")}</tbody>
          </table>
        </section>
        <section>
          <h2>04. RICE Scoring Rubric</h2>
          <table>
            <thead><tr><th>Factor</th><th>Definition</th><th>Scale</th><th>Rationale</th></tr></thead>
            <tbody>${riceTeardown.criteria
              .map(
                (c) =>
                  `<tr><td>${esc(c.factor)}</td><td>${esc(c.definition)}</td><td>${esc(
                    c.scale
                  )}</td><td>${esc(c.rationale)}</td></tr>`
              )
              .join("")}</tbody>
          </table>
        </section>
        <section>
          <h2>05. Prioritized Backlog Matrix</h2>
          <table>
            <thead><tr><th>Rank</th><th>Initiative</th><th>Reach</th><th>Impact</th><th>Confidence</th><th>Effort (PM)</th><th>RICE</th><th>Tier</th></tr></thead>
            <tbody>${sortedRice
              .map(
                (item, idx) =>
                  `<tr><td>#${idx + 1}</td><td>${esc(item.initiative)} — ${esc(
                    item.rationale
                  )}</td><td>${item.reach}</td><td>${item.impact}×</td><td>${
                    item.confidence
                  }%</td><td>${item.effort}</td><td>${computeRiceScore(item).toFixed(
                    1
                  )}</td><td>${esc(item.tier)}</td></tr>`
              )
              .join("")}</tbody>
          </table>
        </section>
        <section>
          <h2>06. Sequencing Takeaways</h2>
          <ul>${riceTeardown.sequencingTakeaways.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </section>
      </article>
    `),
  });

  // 8. CONTACT (/contact)
  pages.push({
    route: "/contact",
    outFile: "contact/index.html",
    title: `Contact ${SITE_CONSTANTS.name} — Product & Engineering`,
    description:
      "Reach out to Yash Mishra via email, phone, GitHub, LinkedIn, or the spam-protected contact form.",
    canonicalUrl: `${ORIGIN}/contact`,
    jsonLd: [
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
    bodyHtml: wrapPage(`
      <section>
        <h1>Contact ${esc(SITE_CONSTANTS.name)}</h1>
        <p>Reach out directly by email, phone, or the spam-protected contact form.</p>
        <ul>
          <li>Email: <a href="mailto:${esc(SITE_CONSTANTS.email)}">${esc(SITE_CONSTANTS.email)}</a></li>
          <li>Phone: <a href="${esc(SITE_CONSTANTS.phoneHref)}">${esc(SITE_CONSTANTS.phone)}</a></li>
          <li>Location: ${esc(SITE_CONSTANTS.locationWorkMode)}</li>
          <li>GitHub: <a href="${esc(SITE_CONSTANTS.githubUrl)}">${esc(SITE_CONSTANTS.githubUrl)}</a></li>
          <li>LinkedIn: <a href="${esc(SITE_CONSTANTS.linkedinUrl)}">${esc(SITE_CONSTANTS.linkedinUrl)}</a></li>
        </ul>
      </section>
    `),
  });

  // 9. PRIVACY (/privacy)
  pages.push({
    route: "/privacy",
    outFile: "privacy/index.html",
    title: `Privacy Policy | ${SITE_CONSTANTS.name}`,
    description:
      "Plain-language privacy policy for Yash Mishra's personal portfolio covering contact messages, local storage, and third-party links.",
    canonicalUrl: `${ORIGIN}/privacy`,
    jsonLd: [
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy" },
      ]),
    ],
    bodyHtml: wrapPage(`
      <section>
        <h1>Privacy Policy</h1>
        <p>This is a static personal portfolio with no user accounts, no advertising trackers, and no third-party analytics cookies.</p>
        <ul>
          <li>Contact form prepares email drafts directly in the browser — nothing is stored on a remote database.</li>
          <li>Only a temporary anti-spam cooldown timestamp is stored in localStorage.</li>
          <li>External links (Compliance Shield, Squad X, GroVize archive, GitHub, LinkedIn) follow their own privacy policies.</li>
          <li>Privacy questions: <a href="mailto:${esc(SITE_CONSTANTS.email)}">${esc(SITE_CONSTANTS.email)}</a></li>
        </ul>
      </section>
    `),
  });

  // 10. CUSTOM 404 (404.html)
  pages.push({
    route: "/404",
    outFile: "404.html",
    title: `Page Not Found | ${SITE_CONSTANTS.name}`,
    description: "The requested page could not be found.",
    canonicalUrl: `${ORIGIN}/`,
    noIndex: true,
    jsonLd: [],
    bodyHtml: wrapPage(`
      <section>
        <h1>404 — Page not found</h1>
        <p>The page you requested does not exist or has moved.</p>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/projects">Projects &amp; Case Studies</a></li>
          <li><a href="/artifacts">PM Artifacts</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </section>
    `),
  });

  return pages;
}
