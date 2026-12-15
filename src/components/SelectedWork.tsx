import { useState } from "react";
import "./SelectedWork.css";

type Project = { name: string; desc: string; tags: string[]; href?: string };

type Work = {
  no: string;
  company: string;
  scope: string;
  tags: string[];
  year: string;
  /** Spec-sheet facts (NASA-manual style), taken from `scope`. */
  team: string;
  result: string;
  projects: Project[];
};

const WORK: Work[] = [
  {
    no: "01",
    company: "SimonsVoss · Allegion",
    scope:
      "Central PM across two .NET teams (11 engineers) on an enterprise access-control platform, owning the API and multi-tenancy model.",
    tags: [".NET", "SQL", "Angular", "Security", "Multi-tenancy"],
    year: "2025",
    team: "11 engineers",
    result: "Owns API + tenancy model",
    projects: [
      {
        name: "AXM API platform",
        desc: "Lead the team owning the server-side platform, its APIs, and domain data.",
        tags: [".NET", "CQRS", "Public API", "Security"],
      },
      {
        name: "Cloud tenancy platform",
        desc: "Lead the team owning multi-tenancy: data isolation, onboarding, and project-based access.",
        tags: ["Multi-tenancy", "Cloud", "Data isolation"],
      },
      {
        name: "SuperAdmin platform",
        desc: "Led the SuperAdmin platform (identity, provisioning, licensing) until all work was delivered.",
        tags: ["IAM", ".NET", "SQL", "Provisioning"],
      },
      {
        name: "Client service desk",
        desc: "Feedback intake and triage workflow for the client.",
        tags: ["Triage", "Feedback intake"],
      },
    ],
  },
  {
    no: "02",
    company: "Arcadia",
    scope:
      "Ran R&D modernization across 150+ engineers: cloud and platform consolidation, the SOC 2 program, and a $3M AWS budget.",
    tags: ["AWS", "DevOps", "SOC 2", "Roadmap", "Cost"],
    year: "2023–25",
    team: "150+ engineers",
    result: "AWS $5M → $3M",
    projects: [
      {
        name: "MySQL 5.7 → 8.0 upgrades",
        desc: "Upgraded 50 backend services with zero downtime and full data integrity.",
        tags: ["SQL", "Zero-downtime"],
      },
      {
        name: "AWS SDK v1 → v2 migration",
        desc: "Migrated the Java SDK ahead of AWS end-of-support timelines.",
        tags: ["AWS", "Java", "DevOps"],
      },
      {
        name: "Java 8 → 21 + Spring Boot 3",
        desc: "Moved 100+ microservices to Spring Boot 3 and modernised pipelines.",
        tags: ["Java", "100+ services"],
      },
      {
        name: "AWS cost reduction $5M → $3M",
        desc: "Led the SRE team cutting the yearly AWS budget 40% through continuous cost monitoring and reserved instances, with no performance hit.",
        tags: ["AWS", "SRE", "FinOps"],
      },
      {
        name: "Quarterly tech roadmap",
        desc: "Owned the quarterly technology roadmap for the whole engineering org, consumed by leadership and delivery teams alike.",
        tags: ["Roadmap", "Leadership", "Planning"],
      },
      {
        name: "Epic capitalization",
        desc: "Classified engineering effort as capitalizable R&D with finance, feeding the yearly tax audit.",
        tags: ["Finance", "R&D", "Audit"],
      },
      {
        name: "AI tool spend monitoring",
        desc: "Unified Claude, Cursor and Copilot spend into one view from vendor dashboards and exported reports.",
        tags: ["AI", "Cost", "Reporting"],
      },
      {
        name: "InfoSec & SRE service desks",
        desc: "Created and maintained service desks for the InfoSec and SRE teams, standardising intake and triage.",
        tags: ["Service desk", "Jira", "InfoSec"],
      },
      {
        name: "Security alert automation",
        desc: "Automated CrowdStrike and other InfoSec alerts into tracked Jira tickets for faster response.",
        tags: ["CrowdStrike", "Jira", "Automation"],
      },
    ],
  },
  {
    no: "03",
    company: "TSD Digital",
    scope:
      "Led delivery on 20 concurrent client products across commerce and Umbraco builds. Bond Jewellery won the MVP Award at Umbraco Conf 2025.",
    tags: ["Commerce", "Umbraco", "CMS", "Delivery"],
    year: "2024–25",
    team: "20 client products",
    result: "MVP Award, Umbraco Conf",
    projects: [
      {
        name: "Bond Jewellery",
        desc: "Award-winning Umbraco e-commerce with optimised product search.",
        tags: ["Umbraco", "E-commerce", "MVP Award"],
        href: "https://bondjewellery.co.uk/",
      },
      {
        name: "Joe Davies",
        desc: "Trade-only store, 10,000+ SKUs, tiered pricing and ERP sync.",
        tags: ["Umbraco", "Trade e-commerce"],
        href: "https://joedavies.co.uk/",
      },
      {
        name: "Ameriband",
        desc: "Enterprise Wi-DAS platform for a US telecom, with partner integrations.",
        tags: [".NET", "Telecom"],
        href: "https://ameriband.com/",
      },
      {
        name: "ETAP Lighting",
        desc: "Multilingual product catalogue and ERP integration for a lighting maker.",
        tags: [".NET", "ERP", "Multilingual"],
        href: "https://etap.com/",
      },
      {
        name: "Delineate.ai",
        desc: "Market-research analytics with real-time audience and brand insights.",
        tags: [".NET", "AI", "Analytics"],
      },
      {
        name: "QuoteHub AI",
        desc: "AI-assisted quoting: pricing, templates and proposal tracking.",
        tags: ["Blazor", "AI", "SQL"],
        href: "https://quotehub.ai/",
      },
      {
        name: "PersonaFin.ai",
        desc: "Personal-finance SaaS with budgeting and AI-driven forecasting.",
        tags: [".NET", "AI", "SaaS"],
        href: "https://www.personafin.ai/",
      },
      {
        name: "Brightwells",
        desc: "Live auction platform for vehicles, machinery and wine.",
        tags: [".NET", "Auctions", "Payments"],
        href: "https://www.brightwells.com/",
      },
      {
        name: "Westons Cider",
        desc: "Corporate site and online shop on a scalable Umbraco CMS.",
        tags: ["Umbraco", "Shop"],
        href: "https://www.westons-cider.co.uk/",
      },
      {
        name: "Wye Valley Brewery",
        desc: "Brand site with storytelling and an interactive find-a-pub map.",
        tags: ["Umbraco", "CMS"],
        href: "https://www.wyevalleybrewery.co.uk/",
      },
      {
        name: "Westgate Labs",
        desc: "Vet diagnostics store with subscriptions and a results portal.",
        tags: ["Umbraco", "Subscriptions"],
        href: "https://www.westgatelabs.co.uk/",
      },
      {
        name: "SafeLives",
        desc: "Accessibility-first charity site with resources and donation flows.",
        tags: [".NET", "Power BI", "Accessibility"],
        href: "https://safelives.org.uk/",
      },
      {
        name: "Advance Joinery",
        desc: "Portfolio-led joinery site with quote forms and CRM.",
        tags: ["Umbraco", "E-commerce"],
        href: "https://advancedjoinery.co.uk/",
      },
      {
        name: "BH Savige",
        desc: "Construction site with galleries, quote forms and CRM integration.",
        tags: [".NET", "Umbraco"],
        href: "https://www.bhsavidge.co.uk/",
      },
      {
        name: "All Nations Centre",
        desc: "Venue platform with event scheduling, bookings and admin tools.",
        tags: [".NET", "Bookings"],
        href: "https://www.allnationscentre.com/",
      },
      {
        name: "Your Epic Home",
        desc: "Home-improvement configurators with lead capture and referrals.",
        tags: [".NET", "Configurators"],
        href: "https://yourepichome.co.uk/",
      },
      {
        name: "Avansere",
        desc: "Innovation-hub site with modular content and marketing automation.",
        tags: ["Angular", "Marketing"],
        href: "https://avansere.no/",
      },
      {
        name: "InfoBrokers",
        desc: "B2B data aggregation with REST APIs and analytics dashboards.",
        tags: [".NET", "REST APIs"],
        href: "https://www.infobrokers.co.uk/",
      },
    ],
  },
  {
    no: "04",
    company: "Vox Teneo",
    scope:
      "Managing Director of a 35-person delivery org running EU institution platforms (Erasmus+, PEGI, D'Ieteren), €2M+ revenue, and M&A integrations.",
    tags: [".NET", "PHP", "EU platforms", "M&A"],
    year: "2021–23",
    team: "35-person org",
    result: "€2M+ revenue",
    projects: [
      {
        name: "Erasmus+",
        desc: "EU-wide platform for education grants and exchange programmes.",
        tags: ["PHP", "Laravel", "EU"],
        href: "https://erasmus-plus.ec.europa.eu/",
      },
      {
        name: "PEGI",
        desc: "Official European game age-rating portal for publishers.",
        tags: ["PHP", "Laravel"],
        href: "https://pegi.info/",
      },
      {
        name: "D'Ieteren Group",
        desc: "Corporate mobility platform for automotive and transport.",
        tags: [".NET", "Mobility"],
        href: "https://www.dieterengroup.com/",
      },
      {
        name: "Thomas & Piron",
        desc: "Multilingual real-estate site with advanced filtering.",
        tags: [".NET", "Real estate"],
        href: "https://www.thomas-piron.lu/",
      },
      {
        name: "IBSA",
        desc: "Urban analytics and neighbourhood-development data platform.",
        tags: [".NET", "Urban data"],
        href: "https://monitoringdesquartiers.brussels/",
      },
      {
        name: "Sport Brussels",
        desc: "Regional portal promoting sport and events across Brussels.",
        tags: [".NET", "Portal"],
        href: "https://sport.brussels/",
      },
      {
        name: "LawBox",
        desc: "LegalTech SaaS for document and contract lifecycle management.",
        tags: [".NET", "LegalTech"],
        href: "https://www.lawbox.com/index.html",
      },
      {
        name: "Genealex",
        desc: "Ancestry research platform with DNA testing and visualisation.",
        tags: [".NET", "MongoDB"],
        href: "https://www.genealex.com/",
      },
      {
        name: "OTRA",
        desc: "NGO platform for youth reintegration through creative projects.",
        tags: [".NET", "NGO"],
        href: "https://www.weareotra.com/",
      },
      {
        name: "Oregon",
        desc: "Multi-channel campaign for the Oregon Speed Cut chainsaw line.",
        tags: [".NET", "Campaign"],
        href: "https://www.oregonproducts.com/en",
      },
      {
        name: "Cremagest",
        desc: "Operations platform for scheduling, billing and reporting.",
        tags: ["PHP", "Laravel"],
        href: "https://www.cremagest.com/",
      },
      {
        name: "WawStreet",
        desc: "Social investment platform connecting traders and analysts.",
        tags: ["PHP", "Fintech"],
        href: "https://wawstreet.com/",
      },
    ],
  },
  {
    no: "05",
    company: "Ananas.mk",
    scope:
      "Led integration tooling for North Macedonia's largest marketplace. Migrated ~100 merchants and lifted sales ~15%.",
    tags: ["Integrations", "APIs", "Marketplace"],
    year: "2023",
    team: "~100 merchants",
    result: "Sales up ~15%",
    projects: [
      {
        name: "Grouper merchant migration",
        desc: "Migrated 100 merchants with structured cutover plans and validation.",
        tags: ["SQL", "REST API", "100 merchants"],
      },
      {
        name: "Merchant API integration",
        desc: "Onboarded 10 merchants with ongoing implementation support.",
        tags: ["SQL", "REST API", "Onboarding"],
      },
    ],
  },
];

function SelectedWork() {
  // Allow any number of rows to be open at once. Opening one no longer closes
  // another, so content above the clicked row never collapses — no scroll jump.
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (no: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(no)) next.delete(no);
      else next.add(no);
      return next;
    });

  return (
    <section className="section" id="work">
      <div className="section__head">
        <div className="section__lead">
          <span className="section__no">02</span>
          <h2 className="section__name">Selected work</h2>
        </div>
        <span className="section__meta">05 engagements / 2021–26</span>
      </div>

      <ol className="work">
        {WORK.map((w) => {
          const isOpen = open.has(w.no);
          return (
            <li className="work-row" key={w.no} data-open={isOpen}>
              <div className="work-row__header">
                <span className="work-row__no">{w.no}</span>
                <div className="work-row__main">
                  <h3 className="work-row__company">{w.company}</h3>
                  <p className="work-row__scope">{w.scope}</p>
                  <dl className="work-spec">
                    <div>
                      <dt>Mission</dt>
                      <dd>No. {w.no}</dd>
                    </div>
                    <div>
                      <dt>Period</dt>
                      <dd>{w.year}</dd>
                    </div>
                    <div>
                      <dt>Scale</dt>
                      <dd>{w.team}</dd>
                    </div>
                    <div>
                      <dt>Result</dt>
                      <dd>{w.result}</dd>
                    </div>
                  </dl>
                  <div className="work-row__tags">
                    {w.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="work-row__toggle work-row__toggle--feature"
                    aria-expanded={isOpen}
                    onClick={() => toggle(w.no)}
                  >
                    <span className="work-row__toggle-arrow" aria-hidden="true">
                      {isOpen ? "▾" : "▸"}
                    </span>
                    {isOpen ? "Hide" : "View"} delivered work
                    <span className="work-row__count">
                      [{isOpen ? "−" : "+"}
                      {w.projects.length}]
                    </span>
                  </button>
                </div>
                <span className="work-row__year">{w.year}</span>
              </div>

              {/* Always rendered so crawlers and no-JS readers see the work;
                  visually collapsed until the row is expanded. */}
              <div
                className={
                  isOpen ? "work-projects" : "work-projects work-projects--collapsed"
                }
              >
                {w.projects.map((p) => {
                    const body = (
                      <>
                        <div className="wp__top">
                          <span className="wp__name">{p.name}</span>
                          {p.href && (
                            <span className="wp__link" aria-hidden="true">
                              ↗
                            </span>
                          )}
                        </div>
                        <p className="wp__desc">{p.desc}</p>
                        <div className="wp__tags">
                          {p.tags.map((t) => (
                            <span className="wp__tag" key={t}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </>
                    );
                    return p.href ? (
                      <a
                        className="wp wp--link"
                        key={p.name}
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="wp" key={p.name}>
                        {body}
                      </div>
                    );
                  })}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default SelectedWork;
