/**
 * Vite plugin: builds the plain-text fallback + JSON-LD from src/data/portfolio.js
 * and injects them into index.html at build time (and in dev).
 *
 * Why: the site is a client-rendered terminal, so the raw HTML would otherwise be
 * an empty <div id="root">. Crawlers, link-preview bots, screen readers and
 * no-JS visitors read this instead — and because it's generated from the same
 * data file as the terminal, the two can't drift apart.
 *
 * index.html has two placeholders: <!--PLAIN_TEXT--> and <!--JSON_LD-->.
 */
import {
  education,
  experience,
  links,
  metrics,
  profile,
  projects,
  skillGroups,
  displayTitle,
} from "../src/data/portfolio.js";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;

function renderPlainText() {
  const company = projects.filter((p) => p.company.startsWith("VectorSpur"));
  const personal = projects.filter((p) => p.featured && !p.company.startsWith("VectorSpur"));
  const archive = projects.filter((p) => !p.featured);

  const projectItem = (p) => {
    const title = p.href ? link(p.href, displayTitle(p)) : esc(displayTitle(p));
    return `<li><strong>${title}</strong> — ${esc(p.kind)}. ${esc(p.summary)}</li>`;
  };

  const roles = experience
    .map(
      (r) => `
      <h3>${esc(r.role)} — ${esc(r.companyFull || r.company)}</h3>
      <p>${esc(r.period)} · ${esc(r.location)}</p>
      <ul>${r.bullets
        .map((b) => `<li>${b.label ? `<strong>${esc(b.label)}:</strong> ` : ""}${esc(b.text)}</li>`)
        .join("")}</ul>`,
    )
    .join("");

  const metricList = [metrics.calls, metrics.campaigns, metrics.clients, metrics.latency, metrics.concurrent]
    .map((m) => `<li><strong>${esc(m.value)}</strong> ${esc(m.label.toLowerCase())}</li>`)
    .join("");

  return `
  <section id="plain-text" aria-label="Plain-text version of this portfolio">
    <div class="plain-inner">
      <p><a class="plain-back" href="#">← Back to the terminal</a></p>
      <h1>${esc(profile.fullName)}</h1>
      <p>${esc(profile.title)} at ${esc(profile.companyFull)} · ${esc(profile.location)}</p>
      <p>${esc(profile.intro)}</p>
      <ul>${metricList}</ul>

      <h2>Products I work on</h2>
      <ul>${company.map(projectItem).join("")}</ul>

      <h2>Experience</h2>
      ${roles}

      <h2>Other projects</h2>
      <ul>${personal.map(projectItem).join("")}</ul>
      <h3>Archive</h3>
      <ul>${archive.map(projectItem).join("")}</ul>

      <h2>Skills</h2>
      <ul>${skillGroups
        .map((g) => `<li><strong>${esc(g.label)}:</strong> ${esc(g.items.join(", "))}</li>`)
        .join("")}</ul>

      <h2>Leadership</h2>
      <p>${esc(profile.leadership)}</p>

      <h2>Education</h2>
      <ul>${education
        .map((e) => `<li>${esc(e.institute)} — ${esc(e.degree)}, ${esc(e.period)} (${esc(e.score)})</li>`)
        .join("")}</ul>

      <h2>Contact</h2>
      <ul>
        <li>Email: ${link(links.emailHref, links.email)}</li>
        <li>GitHub: ${link(links.github, links.github)}</li>
        <li>LinkedIn: ${link(links.linkedin, links.linkedin)}</li>
        <li>LeetCode: ${link(links.leetcode, links.leetcode)}</li>
        <li>Résumé: ${link(links.resume, "PDF on Google Drive")}</li>
        <li>Website: ${link(links.website, links.website)}</li>
      </ul>
    </div>
  </section>`;
}

function renderJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.title,
    worksFor: { "@type": "Organization", name: profile.company, alternateName: "Vriksha AI" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education[0].institute },
    url: links.website,
    email: links.email,
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
    sameAs: [links.github, links.linkedin, links.leetcode],
  };
  // "<" escaped so the JSON can never close the <script> tag early
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

export default function portfolioHtml() {
  return {
    name: "portfolio-html",
    transformIndexHtml(html) {
      return html.replace("<!--PLAIN_TEXT-->", renderPlainText()).replace("<!--JSON_LD-->", renderJsonLd());
    },
  };
}
