import React, { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeIndianRupee,
  Building2,
  Check,
  ChevronRight,
  Cloud,
  GraduationCap,
  Headphones,
  HeartPulse,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

const services = [
  {
    title: "Business Email & Workspace",
    graphTitle: "Email & Workspace",
    short: "Microsoft 365 · Google Workspace",
    description:
      "Set up and manage professional business email, Microsoft 365, Google Workspace and Zoho Workplace.",
    icon: Layers3,
  },
  {
    title: "Cloud Servers, Hosting & Backup",
    graphTitle: "Cloud & Backup",
    short: "Azure · AWS · Tally on Cloud",
    description:
      "Move your business applications and infrastructure to the cloud with hosting, backup and cost management solutions.",
    icon: Cloud,
  },
  {
    title: "Network, Wi-Fi & Firewall",
    graphTitle: "Network & Wi-Fi",
    short: "Office & plant connectivity",
    description:
      "Build secure and reliable connectivity across your offices, plants, branches and remote teams.",
    icon: Network,
  },
  {
    title: "Cybersecurity & Data Protection",
    graphTitle: "Cybersecurity",
    short: "Endpoint · Email · Recovery",
    description:
      "Protect your business systems, information and users with practical security and data protection solutions.",
    icon: ShieldCheck,
  },
  {
    title: "Managed IT Support & AMC",
    graphTitle: "IT Support & AMC",
    short: "Helpdesk · On-site · Monitoring",
    description:
      "Keep your technology running smoothly with ongoing IT support, monitoring, maintenance and annual maintenance contracts.",
    icon: Headphones,
  },
];

const approaches = [
  {
    title: "One Point of Contact",
    description:
      "Coordinate your IT requirements through a single point of contact, from planning to ongoing support.",
    icon: Users,
  },
  {
    title: "Recommendations, Not Brand Pushes",
    description:
      "Technology recommendations based on your requirements, not vendor affiliations or sales targets.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear proposals and quotations in rupees, so you understand what you're investing in.",
    icon: BadgeIndianRupee,
  },
  {
    title: "Support Beyond Setup",
    description:
      "Our involvement doesn't stop at implementation. We help you maintain and manage your technology as your business grows.",
    icon: Headphones,
  },
];

const industries = [
  { title: "Manufacturing & Engineering", icon: Building2 },
  { title: "Hospitals & Healthcare", icon: HeartPulse },
  { title: "Educational Institutions", icon: GraduationCap },
  { title: "CA Firms & Professional Offices", icon: Building2 },
  { title: "Trading & Distribution", icon: Network },
  { title: "Growing Offices (10–200 people)", icon: Users },
];

const aboutPrinciples = [
  {
    title: "Understand Before Recommending",
    description:
      "We begin by understanding your business operations, existing IT setup, challenges and future requirements.",
  },
  {
    title: "Recommend Without Brand Bias",
    description:
      "Our recommendations are driven by your requirements. We focus on the right solution rather than promoting a particular brand or vendor.",
  },
  {
    title: "Keep Things Transparent",
    description:
      "We provide clear proposals, defined scopes and quotations in plain Indian rupees, helping you understand what you're investing in.",
  },
  {
    title: "Take Care of Implementation",
    description:
      "When a solution requires hardware, software licences or infrastructure components, we source what's needed and bring everything together as part of one project quotation.",
  },
  {
    title: "Stay Involved Beyond Setup",
    description:
      "Our work doesn't end with implementation. Through ongoing support, monitoring and maintenance, we help keep your business technology running reliably.",
  },
];

const serviceDetails = [
  {
    id: "business-email-workspace",
    title: "01. Business Email & Workspace",
    tagline: "Give Your Team the Right Tools to Work Better.",
    introduction: [
      "Professional communication and collaboration begin with the right business workspace.",
      "We help businesses set up, migrate and manage their email and workplace applications, making it easier for teams to communicate, collaborate and stay organised.",
    ],
    offers: [
      ["Microsoft 365 Setup", "Business email, applications and collaboration tools configured around your organisation's requirements."],
      ["Google Workspace Setup", "Professional email and workplace collaboration through Google's business productivity platform."],
      ["Zoho Workplace Setup", "Business email and productivity tools tailored to your team's needs."],
      ["Company Domain Email", "Professional email addresses using your business domain."],
      ["Email Migration", "Moving existing business email accounts and services to your chosen platform."],
      ["Licence Management", "Assistance with licence selection, allocation, renewals and ongoing management."],
      ["Staff Training", "Helping your employees understand and use their workplace tools effectively."],
    ],
    goal: "A properly configured business workspace that keeps your team connected and productive.",
    cta: "DISCUSS YOUR WORKSPACE REQUIREMENTS",
  },
  {
    id: "cloud-servers-hosting-backup",
    title: "02. Cloud Servers, Hosting & Backup",
    tagline: "Move Your Business Infrastructure to the Cloud.",
    introduction: [
      "As businesses grow, managing on-premise servers and infrastructure can become increasingly demanding.",
      "We help businesses plan and move suitable workloads to cloud environments, making their IT infrastructure easier to access, manage and scale.",
    ],
    offers: [
      ["Cloud Server Deployment", "Setting up business cloud servers on Microsoft Azure and Amazon Web Services (AWS)."],
      ["Tally & ERP Cloud Migration", "Moving suitable Tally, ERP and business applications to cloud infrastructure."],
      ["File Server Migration", "Moving business file servers and storage environments to the cloud."],
      ["Cloud Hosting", "Hosting solutions for business applications and infrastructure requirements."],
      ["Cloud Backup", "Implementing cloud-based backup solutions to protect important business information."],
      ["Cloud Cost Reviews", "Reviewing cloud usage and expenses to identify opportunities for better cost management."],
    ],
    goal: "A cloud environment that supports your business operations while giving you greater flexibility and control over infrastructure costs.",
    cta: "DISCUSS YOUR CLOUD REQUIREMENTS",
  },
  {
    id: "network-wifi-firewall",
    title: "03. Network, Wi-Fi & Firewall",
    tagline: "Build a Business Network You Can Depend On.",
    introduction: [
      "Reliable connectivity is essential for everyday business operations. From office workstations to production environments and branch locations, your network needs to be designed around how your organisation works.",
      "We help businesses establish and manage secure, reliable network infrastructure.",
    ],
    offers: [
      ["Office & Plant Network Design", "Planning network infrastructure for offices, manufacturing facilities and business locations."],
      ["Business Wi-Fi", "Setting up wireless networks to support employees, devices and daily operations."],
      ["Firewall Setup", "Configuring business firewalls to help protect your network and manage incoming and outgoing traffic."],
      ["VPN Configuration", "Establishing secure connectivity for branch offices and remote employees."],
      ["Structured Cabling", "Planning and implementing structured network cabling for organised and reliable connectivity."],
    ],
    goal: "A well-designed network environment that keeps your business locations, systems and teams connected.",
    cta: "DISCUSS YOUR NETWORK REQUIREMENTS",
  },
  {
    id: "cybersecurity-data-protection",
    title: "04. Cybersecurity & Data Protection",
    tagline: "Protect Your Business. Secure What Matters.",
    introduction: [
      "Business information, systems and digital operations need protection from constantly evolving security threats.",
      "We help businesses implement practical cybersecurity and data protection measures to strengthen their IT environments and reduce exposure to common risks.",
    ],
    offers: [
      ["Endpoint Protection", "Security solutions for business computers, laptops and other endpoint devices."],
      ["Email Security", "Protection measures to help identify and prevent email-based threats, phishing and malicious attachments."],
      ["Backup & Disaster Recovery", "Backup planning and recovery solutions to help businesses protect critical information and prepare for disruptions."],
      ["Access Control", "Managing access to business systems, information and resources based on organisational requirements."],
      ["Staff Awareness Sessions", "Helping employees recognise common cybersecurity threats and follow safer technology practices."],
    ],
    goal: "A more secure business IT environment with better protection for your systems, people and critical information.",
    cta: "DISCUSS YOUR SECURITY REQUIREMENTS",
  },
  {
    id: "managed-it-support-amc",
    title: "05. Managed IT Support & AMC",
    tagline: "Reliable IT Support, Without the Everyday Hassle.",
    introduction: [
      "Keeping business technology running smoothly requires more than occasional troubleshooting. Systems need attention, issues need timely resolution and businesses need visibility into their IT environment.",
      "AmirashX provides ongoing IT support and Annual Maintenance Contracts to help businesses manage their day-to-day technology requirements.",
    ],
    offers: [
      ["Annual Maintenance Contracts (AMC)", "Ongoing IT maintenance and support arrangements based on your business requirements."],
      ["Helpdesk Support", "A point of contact for employees facing everyday IT issues and technical difficulties."],
      ["On-Site Visits", "Technical assistance at your business premises when required."],
      ["IT Monitoring", "Monitoring of relevant IT systems and infrastructure to help identify potential issues."],
      ["Monthly Reports", "Regular visibility into IT support activities, reported issues and the status of your IT environment."],
    ],
    goal: "More organised IT operations, dependable technical assistance and better visibility into your business technology.",
    cta: "DISCUSS YOUR IT SUPPORT REQUIREMENTS",
  },
];

const businessAddress =
  "SB-3, Suraj Moti Apptt, Opposite Shreenathji Darshan Apptt, Ellorapark, Vadodara, Gujarat 390023";
const businessMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  businessAddress,
)}`;

function ArrowLink({ children, href, light = false }) {
  return (
    <a className={`arrow-link${light ? " arrow-link-light" : ""}`} href={href}>
      {children}
      <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}

function Eyebrow({ children, light = false }) {
  return <p className={`eyebrow${light ? " eyebrow-light" : ""}`}>{children}</p>;
}

function Header({ activePage = "home" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const contactHref = activePage === "contact" ? "#contact-details" : "/contact";
  const links = [
    { label: "Home", href: activePage === "home" ? "#home" : "/", page: "home" },
    { label: "Services", href: "/services", page: "services" },
    { label: "About Us", href: "/about", page: "about" },
    { label: "Contact Us", href: contactHref, page: "contact" },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href={activePage === "home" ? "#home" : "/"} aria-label="AmirashX home">
          <img src="/logo-full.png" alt="" />
        </a>
        <nav className={`main-nav${menuOpen ? " main-nav-open" : ""}`} aria-label="Primary">
          {links.map(({ label, href, page }) => (
            <a
              key={label}
              href={href}
              aria-current={page === activePage ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            className="mobile-nav-cta"
            href={contactHref}
            onClick={() => setMenuOpen(false)}
          >
            Talk to Experts <ArrowUpRight size={14} />
          </a>
        </nav>
        <a className="header-cta" href={contactHref}>
          Talk to Experts <ArrowUpRight size={14} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={25} /> : <Menu size={27} />}
        </button>
      </div>
    </header>
  );
}

function StackPreview() {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const isPaused = isHovered || hasFocus;

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const timerId = window.setTimeout(() => {
      setActive((current) => (current + 1) % services.length);
    }, 2600);

    return () => window.clearTimeout(timerId);
  }, [active, isPaused]);

  return (
    <div className="stack-preview">
      <div
        className="orbit-stage"
        role="group"
        aria-label="The AmirashX orbit: five connected IT service layers around your business"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setHasFocus(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
        }}
      >
        <span className="orbit-ring orbit-ring-outer" aria-hidden="true" />
        <span className="orbit-ring orbit-ring-inner" aria-hidden="true" />
        <span className="orbit-center" aria-hidden="true">
          <span className="orbit-center-icon">
            <Building2 size={24} strokeWidth={1.6} />
          </span>
          <strong>YOUR BUSINESS</strong>
          <small>AT THE CENTER</small>
        </span>
        {services.map(({ title, graphTitle, short, icon: Icon }, index) => (
          <button
            className={`orbit-node orbit-node-${index + 1}${active === index ? " active" : ""}`}
            key={title}
            type="button"
            onClick={() => setActive(index)}
            aria-pressed={active === index}
            aria-label={`Layer 0${index + 1}: ${title}. ${short}`}
          >
            <span className="orbit-node-icon">
              <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="orbit-node-copy">
              <small>LAYER 0{index + 1}</small>
              <strong>{graphTitle}</strong>
              <span>{short}</span>
            </span>
          </button>
        ))}
      </div>
      <div
        className="mobile-orbit-stage"
        role="group"
        aria-label="Five connected IT service layers around your business"
        onFocusCapture={() => setHasFocus(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
        }}
      >
        <div className="mobile-orbit-hub">
          <span className="mobile-orbit-core" aria-hidden="true">
            <Building2 size={26} strokeWidth={1.6} />
          </span>
          <span className="mobile-orbit-hub-copy">
            <small>AT THE CENTER</small>
            <strong>YOUR BUSINESS</strong>
            <span>Five connected service layers</span>
          </span>
        </div>
        <div className="mobile-orbit-list" role="group" aria-label="Choose a service layer">
          <span className="mobile-orbit-track" aria-hidden="true">
            <span style={{ top: `${active * 25}%` }} />
          </span>
          {services.map(({ title, graphTitle, short, icon: Icon }, index) => (
            <button
              className={`mobile-orbit-node${active === index ? " active" : ""}`}
              key={title}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              aria-label={`Layer 0${index + 1}: ${title}. ${short}`}
            >
              <span className="mobile-orbit-index">0{index + 1}</span>
              <span className="mobile-orbit-icon">
                <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="mobile-orbit-copy">
                <small>LAYER 0{index + 1}</small>
                <strong>{graphTitle}</strong>
              </span>
            </button>
          ))}
        </div>
      </div>
      <p className="active-layer">
        <span /> Layer 0{active + 1} — {services[active].title}
      </p>
      <a className="stack-more" href="/services">
        Explore All Services <ArrowRight size={13} />
      </a>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-partner-badge">
            <span className="hero-partner-check">
              <Check size={13} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <span>Technology partner you can rely on!</span>
          </p>
          <p className="eyebrow eyebrow-light hero-location-label">
            Business IT Solutions | Vadodara &amp; Gujarat
          </p>
          <h1>
            Your Business IT:
            <span>Planned, Secured</span>
            &amp; Supported.
          </h1>
          <p>
            From cloud infrastructure and business email to network security and ongoing IT
            support, AmirashX helps growing businesses build and manage reliable technology
            environments.
          </p>
          <p className="hero-supporting-copy">
            One point of contact for the technology your business depends on.
          </p>
          <div className="hero-actions">
            <a className="button button-orange" href="/services">
              Explore Our Services <ArrowRight size={16} />
            </a>
            <a className="button button-outline" href="#contact">
              Talk to Experts <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <StackPreview />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section-pale" id="services">
      <div className="section-wrap">
        <div className="section-intro services-intro">
          <div>
            <Eyebrow>The AmirashX Stack</Eyebrow>
            <h2>Five Layers. One Point of IT Contact for You!</h2>
          </div>
          <p>
            We plan, implement, secure and support the technology that keeps your business
            running. Our services work together as one connected IT environment, tailored to
            your business needs.
          </p>
        </div>
        <div className="service-list">
          {services.map(({ title, description, icon: Icon }, index) => (
            <a className="service-row" href="#contact" key={title}>
              <div className="service-index">
                <span>0{index + 1}</span>
                <span className="service-icon"><Icon size={19} strokeWidth={1.6} /></span>
              </div>
              <div className="service-text">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <ArrowUpRight className="service-arrow" size={17} strokeWidth={1.5} />
            </a>
          ))}
        </div>
        <div className="services-more">
          <a className="button button-subtle" href="/services">
            Explore All Services <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="approach section-white" id="approach">
      <div className="section-wrap">
        <div className="approach-intro">
          <Eyebrow>A Different Approach to IT</Eyebrow>
          <h2>
            Practical Advice. Clear Costs.
            <span>Accountability.</span>
          </h2>
          <p>
            Choosing the right technology shouldn't be complicated. We make the process
            straightforward with an approach built around your business.
          </p>
        </div>
        <div className="approach-grid">
          {approaches.map(({ title, description, icon: Icon }) => (
            <article className="approach-card" key={title}>
              <span className="approach-icon"><Icon size={17} strokeWidth={1.7} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="industries" id="industries">
      <div className="section-wrap industries-inner">
        <div className="industries-copy">
          <Eyebrow light>Industries We Support</Eyebrow>
          <h2>Technology That Grows With Your Business.</h2>
          <p>
            We work with growing businesses and institutions across Vadodara and Gujarat,
            understanding the different technology requirements of each. From manufacturing and
            engineering companies to hospitals, educational institutions, professional offices
            and trading businesses, we help organisations build dependable IT environments.
          </p>
        </div>
        <div className="industry-grid">
          {industries.map(({ title, icon: Icon }) => (
            <div className="industry-card" key={title}>
              <span><Icon size={17} strokeWidth={1.6} /></span>
              <p>{title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about home-about section-pale" id="about">
      <div className="section-wrap about-inner home-about-inner">
        <div className="home-about-overview">
          <Eyebrow>The Experience Behind AmirashX</Eyebrow>
          <h2>Built on Enterprise Experience, Focused on Your Business!</h2>
          <ul className="home-about-metrics" aria-label="Founder experience highlights">
            <li>
              <strong>8+</strong>
              <span>Years with Fortune 500 companies</span>
            </li>
            <li>
              <strong>$50M</strong>
              <span>Distribution portfolio at Ingram Micro</span>
            </li>
            <li>
              <strong>B2B</strong>
              <span>Enterprise sales at American Express</span>
            </li>
          </ul>
        </div>
        <div className="about-copy">
          <p className="about-lead">
            AmirashX brings together hands-on business understanding and experience gained
            across leading organisations.
          </p>
          <p>
            Our founder brings over 8 years of experience with Fortune 500 companies, including
            managing a $50M distribution portfolio at Ingram Micro and working in B2B enterprise
            sales at American Express.
          </p>
          <p>
            That experience shapes how we approach technology: understand the business first,
            recommend thoughtfully and take responsibility for getting things right.
          </p>
          <ArrowLink href="/about">Get to Know Us</ArrowLink>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-orbit contact-orbit-one" aria-hidden="true" />
      <div className="contact-orbit contact-orbit-two" aria-hidden="true" />
      <div className="contact-content">
        <Eyebrow light>IT problem? Contact Us!</Eyebrow>
        <h2>Let's Get Your Business IT Right!</h2>
        <p>
          Whether you're setting up a new IT environment, moving to the cloud, strengthening
          security or looking for dependable ongoing support, let's discuss what your business
          needs.
        </p>
        <a className="button button-orange" href="mailto:hello@amirashx.com">
          Talk to Experts <ArrowUpRight size={16} />
        </a>
      </div>
      <ArrowDownRight className="contact-mark" size={70} strokeWidth={0.75} aria-hidden="true" />
    </section>
  );
}

function PageHero({ eyebrow, title, paragraphs, actions = [] }) {
  return (
    <section className="page-hero">
      <div className="section-wrap">
        {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
        <h1>{title}</h1>
        <div className="page-hero-copy">
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        {actions.length > 0 && (
          <div className="page-hero-actions">
            {actions.map(({ label, href }, index) => (
              <a
                className={`button ${index === 0 ? "button-orange" : "button-outline"}`}
                href={href}
                key={label}
              >
                {label}
                {index === 0
                  ? <ArrowRight size={16} aria-hidden="true" />
                  : <ArrowUpRight size={15} aria-hidden="true" />}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function DocumentCTA({ title, paragraphs, buttonText }) {
  return (
    <section className="contact">
      <div className="contact-orbit contact-orbit-one" aria-hidden="true" />
      <div className="contact-orbit contact-orbit-two" aria-hidden="true" />
      <div className="contact-content">
        <h2>{title}</h2>
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <a className="button button-orange" href="/contact">
          {buttonText} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <ArrowDownRight className="contact-mark" size={70} strokeWidth={0.75} aria-hidden="true" />
    </section>
  );
}

function AboutPage() {
  const coreServices = services.map(({ title }) => title);
  const audiences = [
    "Hospitals and healthcare facilities",
    "Schools and educational institutions",
    "CA firms and professional offices",
    "Trading and distribution companies",
    "Growing offices with teams of 10–200 people",
  ];
  const onsiteLocations = [
    "Vadodara",
    "Halol",
    "Savli",
    "Por",
    "Waghodia",
    "Nearby GIDC estates",
  ];

  return (
    <>
      <PageHero
        title="Business Technology, Built Around Your Needs"
        paragraphs={[
          "Every business depends on technology. But getting the right systems in place, keeping them secure and ensuring everything works together takes the right approach.",
          "At AmirashX, we help businesses plan, implement, secure and manage their IT environments through practical technology solutions and dependable ongoing support.",
          "Based in Vadodara, we work with businesses and institutions across Gujarat to make technology simpler, more reliable and easier to manage.",
        ]}
      />
      <section className="document-section section-pale" id="who-we-are">
        <div className="section-wrap">
          <Eyebrow>Get to Know Us</Eyebrow>
          <h2>More Than IT Services. A Better Way to Manage Technology.</h2>
          <div className="document-copy">
            <p>
              AmirashX is a B2B IT solutions company focused on helping growing businesses
              build and maintain reliable technology environments.
            </p>
            <p>
              We understand that IT requirements go beyond purchasing computers or installing
              software. Businesses need systems that communicate with each other, networks
              that stay reliable, data that remains protected and technical support they can
              count on.
            </p>
            <p>That's where we come in.</p>
            <p>
              Through our five core service areas, collectively known as <strong>The AmirashX
              Stack</strong>, we bring together the essential elements of business IT:
            </p>
          </div>
          <ul className="core-service-list">
            {coreServices.map((title) => <li key={title}>{title}</li>)}
          </ul>
          <p className="document-copy">
            Rather than treating these as disconnected services, we look at how they work
            together to support your business operations.
          </p>
        </div>
      </section>
      <section className="about about-story section-white">
        <div className="section-wrap about-inner about-story-inner">
          <div className="about-story-lead">
            <Eyebrow>The Story Behind AmirashX</Eyebrow>
            <h2>From Enterprise Experience to Building Something of My Own!</h2>
            <blockquote className="founder-quote">
              <span className="founder-quote-mark" aria-hidden="true">&ldquo;</span>
              <p>
                The goal is simple: make business technology easier to understand, implement
                and manage.
              </p>
              <footer>
                <strong>Kaushal Parikh</strong>
                <span>Founder</span>
              </footer>
            </blockquote>
          </div>
          <div className="about-story-copy">
            <p>
              My professional journey has given me the opportunity to work across technology
              distribution, enterprise sales and business operations.
            </p>
            <p>
              Over 8 years of experience with Fortune 500 companies helped me understand how
              businesses evaluate technology, make purchasing decisions and manage their
              operational requirements.
            </p>
            <p>
              At <strong>Ingram Micro</strong>, I managed a $50 million distribution portfolio
              across more than 2,000 channel partners, working with technology brands such as
              HP, Canon, Logitech and Targus.
            </p>
            <p>
              At <strong>American Express</strong>, I gained experience in B2B enterprise
              sales, developing a deeper understanding of business requirements and enterprise
              relationships.
            </p>
            <p>
              These experiences gave me valuable exposure to the business side of technology,
              from understanding complex requirements to navigating technology choices and
              commercial decisions.
            </p>
            <p>They also shaped the thinking behind AmirashX.</p>
            <p>
              I wanted to build a company that approaches business IT differently: one that
              starts by understanding the business, recommends technology based on actual
              requirements and takes responsibility beyond the initial purchase or
              implementation.
            </p>
            <p>That's what AmirashX aims to be.</p>
            <p>
              Not just another IT vendor, but a dependable point of contact for businesses
              looking to plan, manage and strengthen their technology environments.
            </p>
            <div className="founder-signature">
              <strong>Kaushal Parikh</strong>
              <span>Founder</span>
            </div>
            <p className="founder-disclaimer">
              The brands mentioned above relate to the founder's previous professional
              experience and do not represent current AmirashX partnerships or affiliations.
            </p>
          </div>
        </div>
      </section>
      <section className="document-section section-pale">
        <div className="section-wrap">
          <Eyebrow>How We Think</Eyebrow>
          <h2>Technology Recommendations Should Start With Your Business.</h2>
          <div className="document-copy">
            <p>We believe good IT decisions begin with understanding, not selling.</p>
            <p>
              Every organisation has different requirements, existing systems and budgets.
              Our approach is built around finding solutions that make sense for the business,
              rather than pushing products or predefined packages.
            </p>
          </div>
          <div className="principle-grid">
            {aboutPrinciples.map(({ title, description }, index) => (
              <article className="principle-card" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="industries industries-page">
        <div className="section-wrap industries-inner">
          <div className="industries-copy">
            <Eyebrow light>Our Focus</Eyebrow>
            <h2>Supporting Businesses at Every Stage of Growth.</h2>
            <p>
              We work with growing businesses and institutions across Vadodara and Gujarat,
              with a particular understanding of the technology requirements of manufacturing
              and engineering organisations.
            </p>
            <p>Our approach also supports:</p>
            <ul className="audience-list">
              {audiences.map((audience) => <li key={audience}>{audience}</li>)}
            </ul>
            <p>
              Whether you're establishing your IT infrastructure for the first time or
              improving an existing environment, we focus on solutions that support the way
              your organisation works.
            </p>
          </div>
        </div>
      </section>
      <section className="document-section coverage-section section-pale">
        <div className="section-wrap coverage-layout">
          <div className="coverage-copy">
            <Eyebrow>Where We Work</Eyebrow>
            <h2>On-Site Across Central Gujarat. Remote Across the State.</h2>
            <p>
              Our team works on-site with businesses in Vadodara and the industrial areas
              around it. Email, cloud and security work can be delivered remotely to
              businesses anywhere in Gujarat.
            </p>
          </div>
          <div className="coverage-card" role="group" aria-label="On-site service area">
            <Eyebrow>On-Site Service Area</Eyebrow>
            <ul className="coverage-locations">
              {onsiteLocations.map((location) => (
                <li key={location}>
                  <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>{location}</span>
                </li>
              ))}
            </ul>
            <div className="coverage-remote">
              <span className="coverage-remote-icon">
                <Cloud size={16} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <p>
                <strong>Remote:</strong> Email, cloud and cybersecurity services for
                businesses across Gujarat.
              </p>
            </div>
          </div>
        </div>
      </section>
      <DocumentCTA
        title="Let's Build an IT Environment Your Business Can Rely On."
        paragraphs={[
          "Good technology should make business operations easier, not more complicated.",
          "Tell us what your business needs. We'll help you understand the options, identify the right solutions and plan the next steps.",
        ]}
        buttonText="Get in Touch"
      />
    </>
  );
}

function ContactPage() {
  const [submissionStatus, setSubmissionStatus] = useState({
    type: "idle",
    message: "",
  });
  const contactOptions = [
    { label: "Email", value: "hello@amirashx.com", href: "mailto:hello@amirashx.com", icon: Mail },
    { label: "Phone", value: "+91-7738856746", href: "tel:+917738856746", icon: Phone },
    { label: "Office address", value: businessAddress, href: businessMapsUrl, icon: MapPin },
  ];

  const handleInquirySubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const emailJsServiceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID || "").trim();
    const emailJsTemplateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "").trim();
    const emailJsPublicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "").trim();
    if (!emailJsServiceId || !emailJsTemplateId || !emailJsPublicKey) {
      setSubmissionStatus({
        type: "activation",
        message:
          "Online email delivery isn't configured. You can send this inquiry from your email app instead.",
        mailto: `mailto:hello@amirashx.com?subject=${encodeURIComponent(
          `Website inquiry from ${name}`,
        )}&body=${encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nInquiry:\n${message}`,
        )}`,
      });
      return;
    }

    const form = event.currentTarget;
    setSubmissionStatus({ type: "sending", message: "Sending your inquiry..." });

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      let response;
      try {
        response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            service_id: emailJsServiceId,
            template_id: emailJsTemplateId,
            user_id: emailJsPublicKey,
            template_params: {
              name,
              email,
              phone,
              message,
              subject: `Website inquiry from ${name}`,
            },
          }),
          signal: controller.signal,
        });
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          throw new Error("The request timed out, and we couldn't confirm delivery.");
        }
        if (error instanceof TypeError) {
          throw new Error("We couldn't connect to the email service.");
        }
        throw error;
      } finally {
        window.clearTimeout(timeoutId);
      }

      if (response.status === 429) {
        throw new Error("The email service is busy. Please wait a moment before trying again.");
      }
      if (response.status >= 500) {
        throw new Error("The email service is temporarily unavailable.");
      }
      if (!response.ok) {
        throw new Error("The email service rejected the inquiry. Please check its configuration.");
      }

      form.reset();
      setSubmissionStatus({
        type: "success",
        message: "Thank you. Your inquiry has been sent to AmirashX.",
      });
    } catch (error) {
      setSubmissionStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn't send your inquiry. Please try again.",
      });
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Get Your Business IT Right!"
        paragraphs={[
          "Whether you're setting up a new IT environment, moving to the cloud, strengthening security or looking for dependable ongoing support, let's discuss what your business needs.",
        ]}
        actions={[
          { label: "Email Us", href: "mailto:hello@amirashx.com" },
          { label: "Call Us", href: "tel:+917738856746" },
        ]}
      />
      <section className="document-section section-pale contact-inquiry-section" id="contact-details">
        <div className="section-wrap contact-inquiry-layout">
          <aside className="contact-details-panel" aria-labelledby="contact-details-heading">
            <Eyebrow>Get in Touch</Eyebrow>
            <h2 id="contact-details-heading">Contact AmirashX</h2>
            <div className="contact-details-grid">
              {contactOptions.map(({ label, value, href, icon: Icon }) => {
                const content = (
                  <>
                    <span className="contact-details-icon"><Icon size={21} aria-hidden="true" /></span>
                    <span className="contact-details-copy">
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </span>
                    {href && <ArrowUpRight size={17} aria-hidden="true" />}
                  </>
                );

                return href ? (
                  <a className="contact-details-card" href={href} key={label}>
                    {content}
                  </a>
                ) : (
                  <div className="contact-details-card" key={label}>
                    {content}
                  </div>
                );
              })}
            </div>
            <a
              className="contact-social-link"
              href="https://www.linkedin.com/company/amirashx/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-details-icon">
                <Linkedin size={19} aria-hidden="true" />
              </span>
              <span className="contact-social-url">
                https://www.linkedin.com/company/amirashx/
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </aside>
          <div className="contact-inquiry-panel">
            <Eyebrow>Business Inquiries</Eyebrow>
            <h2>Have a Question? Send Us an Inquiry.</h2>
            <form className="contact-form" onSubmit={handleInquirySubmit}>
              <div className="contact-form-grid">
                <label className="contact-form-field">
                  <span>Your name</span>
                  <input autoComplete="name" name="name" required />
                </label>
                <label className="contact-form-field">
                  <span>Email address</span>
                  <input autoComplete="email" name="email" required type="email" />
                </label>
                <label className="contact-form-field contact-form-phone">
                  <span>Phone number</span>
                  <input autoComplete="tel" name="phone" required type="tel" />
                </label>
                <label className="contact-form-field contact-form-message">
                  <span>Your inquiry</span>
                  <textarea name="message" required rows="5" />
                </label>
              </div>
              <div className="contact-form-actions">
                <p className="contact-form-note">
                  Your inquiry will be sent to hello@amirashx.com.
                </p>
                <button
                  className="button button-orange"
                  type="submit"
                  disabled={submissionStatus.type === "sending"}
                >
                  {submissionStatus.type === "sending" ? "Sending..." : "Submit Inquiry"}
                  {submissionStatus.type !== "sending" && (
                    <ArrowRight size={16} aria-hidden="true" />
                  )}
                </button>
              </div>
            </form>
            {submissionStatus.type !== "idle" && (
              <div
                className="contact-form-result"
                data-status={submissionStatus.type}
                role={submissionStatus.type === "error" ? "alert" : "status"}
                aria-live={submissionStatus.type === "error" ? "assertive" : "polite"}
              >
                {submissionStatus.message}
                {(submissionStatus.type === "error" || submissionStatus.type === "activation") && (
                  <>
                    {" "}
                    <a href={submissionStatus.mailto || "mailto:hello@amirashx.com"}>
                      {submissionStatus.mailto ? "Open your email app" : "Email us directly"}
                    </a>.
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function ServicesPage() {
  const approachSteps = [
    "Understand your business requirements.",
    "Recommend suitable technologies and solutions.",
    "Provide clear proposals and quotations in Indian rupees.",
    "Coordinate sourcing and implementation.",
    "Support your IT environment as your requirements evolve.",
  ];
  const serviceFAQs = [
    {
      question: "Do you work with companies that already have an IT person?",
      answer:
        "Yes. We work alongside in-house IT staff and take on what one person cannot cover, such as security, cloud projects and backup.",
    },
    {
      question: "Which brands do you work with?",
      answer:
        "We recommend brands and technologies that fit your business requirements, rather than pushing a particular product or brand.",
    },
    {
      question: "Can we start with just one project?",
      answer:
        "Yes. You can engage us for one specific requirement or project and add services as your needs grow.",
    },
    {
      question: "How do you charge?",
      answer:
        "Our charges depend on the scope of work. After understanding your requirements, we provide a clear proposal and quotation in Indian rupees.",
    },
  ];
  const faqStructuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: serviceFAQs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqStructuredData }}
      />
      <PageHero
        eyebrow="Our Services"
        title="Complete IT Solutions for Growing Businesses."
        paragraphs={[
          "From setting up business email and cloud infrastructure to securing networks and managing everyday IT operations, AmirashX brings together the essential technology services your business needs.",
          "We plan, implement, secure and support your IT environment through one coordinated approach, tailored to the way your business operates.",
        ]}
        actions={[
          { label: "Explore Our Services", href: "#service-areas" },
          { label: "Get in Touch", href: "/contact" },
        ]}
      />
      <section className="document-section section-white">
        <div className="section-wrap">
          <Eyebrow>Our Approach to Business IT</Eyebrow>
          <h2>The AmirashX Stack</h2>
          <h3 className="document-subheading">Five Layers. One Point of Contact for Your IT.</h3>
          <div className="document-copy">
            <p>Business technology works best when everything works together.</p>
            <p>
              Your email systems, cloud infrastructure, office networks, cybersecurity and
              ongoing IT support are all connected. Managing them separately can create
              unnecessary complexity and gaps in your technology environment.
            </p>
            <p>At AmirashX, we bring these essential areas together under one approach: The AmirashX Stack.</p>
            <p>
              Whether you need help with one specific requirement or want to build a complete
              IT environment, we help you identify, implement and manage the right solutions.
            </p>
          </div>
          <div className="service-flow" role="group" aria-label="Explore our five connected IT service areas">
            <ol className="service-flow-list">
              {services.map(({ title, icon: Icon }, index) => (
                <li className="service-flow-item" key={title}>
                  <a href={`/services#service-${serviceDetails[index].id}`}>
                    <span className="service-flow-icon">
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="service-flow-number">0{index + 1}</span>
                    <span className="service-flow-title">{title}</span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="service-flow-caption">
              <span aria-hidden="true" />
              Five connected service areas. One point of contact.
            </p>
          </div>
        </div>
      </section>
      <section className="service-details section-pale" id="service-areas">
        <div className="section-wrap">
          <Eyebrow>Our Five Service Areas</Eyebrow>
          {serviceDetails.map((service) => (
            <article
              className="service-detail"
              id={`service-${service.id}`}
              key={service.id}
            >
              <div className="service-detail-heading">
                <h2>{service.title}</h2>
                <h3>{service.tagline}</h3>
                <figure className="service-detail-art" aria-hidden="true">
                  <img
                    src={`/service-${service.id}.svg`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
              <div className="service-detail-content">
                {service.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <h4>What We Offer:</h4>
                <ul className="service-offers">
                  {service.offers.map(([title, description]) => (
                    <li key={title}><strong>{title}:</strong> {description}</li>
                  ))}
                </ul>
                <p className="service-goal"><strong>The Goal:</strong> {service.goal}</p>
                <a className="button button-subtle" href="/contact">
                  {service.cta} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="document-section section-white">
        <div className="section-wrap document-copy">
          <Eyebrow>Why the Stack Matters</Eyebrow>
          <h2>Your IT Requirements Are Connected. Your IT Support Should Be Too.</h2>
          <p>
            A business setting up a new office may need professional email, cloud servers,
            network infrastructure, cybersecurity and ongoing IT maintenance.
          </p>
          <p>
            Managing each requirement separately can lead to disconnected systems,
            unnecessary complexity and unclear responsibility.
          </p>
          <p>The AmirashX Stack brings these five areas together under one coordinated approach.</p>
          <p>
            You can engage us for an individual requirement or bring multiple IT requirements
            together into a broader solution.
          </p>
          <p>
            Either way, you have one point of contact to help understand your needs, coordinate
            the work and support your technology environment.
          </p>
        </div>
      </section>
      <section className="document-section solutions-overview section-pale">
        <div className="section-wrap solutions-layout">
          <div className="solutions-copy">
            <Eyebrow>Not Just Products. Complete Solutions.</Eyebrow>
            <h2>The Right Technology, Without the Unnecessary Complexity</h2>
            <h3 className="solutions-subheading">
              AmirashX is a solutions and services company, not a hardware shop.
            </h3>
            <p>We don't push products or recommend technology simply because a particular brand is available.</p>
            <p>
              We first understand your requirements and then identify the appropriate combination
              of services, hardware and software needed to address them.
            </p>
            <p>
              When a project requires laptops, firewalls, switches, software licences or other
              infrastructure components, we source them and include them in one clear project
              quotation.
            </p>
            <p>
              Our focus remains on the solution, its implementation and the support your business
              needs beyond the initial setup.
            </p>
          </div>
          <aside className="solutions-approach-card" aria-label="Our Approach">
            <Eyebrow>Our Approach</Eyebrow>
            <ol className="solutions-steps">
              {approachSteps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </aside>
        </div>
      </section>
      <DocumentCTA
        title="Let's Find the Right IT Solutions for Your Business"
        paragraphs={[
          "Whether you need a new cloud setup, better network infrastructure, stronger cybersecurity or dependable IT support, we're here to help you make informed technology decisions.",
          "Tell us about your requirements. Let's work out the right way forward.",
        ]}
        buttonText="Get in Touch"
      />
      <section className="service-faq-section section-white">
        <div className="section-wrap service-faq-layout">
          <div className="service-faq-intro">
            <Eyebrow>Questions We Often Hear</Eyebrow>
            <h2>Before You Get in Touch</h2>
            <p>Straight answers to what business owners usually ask us first.</p>
          </div>
          <div className="service-faq-list">
            {serviceFAQs.map(({ question, answer }, index) => (
              <details className="service-faq-item" key={question} open={index === 0}>
                <summary>{question}</summary>
                <p className="service-faq-answer">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Footer({ activePage = "home" }) {
  return (
    <footer className="footer">
      <div className="section-wrap">
        <div className="footer-main">
          <div className="footer-about">
            <a className="footer-brand" href={activePage === "home" ? "#home" : "/"}>
              <img src="/logo-full.png" alt="AmirashX - IT Solutions you can count on!" />
            </a>
          </div>
          <div className="footer-column">
            <h3>The AmirashX Stack</h3>
            <ul>
              {services.map(({ title }, index) => (
                <li key={title}>
                  <a href={`/services#service-${serviceDetails[index].id}`}>
                    {title}<ChevronRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-column footer-contact">
            <h3>Contact Us</h3>
            <ul>
              <li><a href="mailto:hello@amirashx.com">hello@amirashx.com</a></li>
              <li><a href="tel:+917738856746">+91-7738856746</a></li>
              <li><span>Vadodara, Gujarat</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 AmirashX. All rights reserved.</p>
          <p>Vadodara · Gujarat</p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  const [isHeroVisible, setIsHeroVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setIsHeroVisible(entry.isIntersecting);
    });

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      className={`whatsapp${isHeroVisible ? " is-hero-visible" : ""}`}
      href="https://wa.me/917738856746"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.7l6.6-1.7A12.6 12.6 0 1 0 16 3.2Z" />
        <path d="M12.1 10.1c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.3 2.5 4 6.1 5.4 3 .1 3.6-.5 4.2-1.1.5-.6.7-1.2.7-1.7s-.2-.6-.6-.8l-2.1-1c-.3-.1-.6-.2-.8.2s-.9 1.1-1.1 1.3c-.2.2-.4.3-.7.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.8-2.2-2-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.2 0-.5 0-.7l-.9-2.1Z" />
      </svg>
    </a>
  );
}

export default function App() {
  const [currentLocation, setCurrentLocation] = useState(
    () => `${window.location.pathname}${window.location.search}${window.location.hash}`,
  );
  const path = currentLocation.split(/[?#]/, 1)[0].replace(/\/+$/, "").toLowerCase() || "/";
  const activePage = path === "/about"
    ? "about"
    : path === "/services"
      ? "services"
      : path === "/contact"
        ? "contact"
        : "home";

  const handleInternalNavigation = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    ) {
      return;
    }

    const link = event.target.closest("a");
    if (!link || link.target || link.hasAttribute("download")) return;

    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin) return;

    const nextLocation = `${destination.pathname}${destination.search}${destination.hash}`;
    if (nextLocation === currentLocation) return;

    event.preventDefault();
    window.history.pushState({}, "", nextLocation);
    setCurrentLocation(nextLocation);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentLocation(
        `${window.location.pathname}${window.location.search}${window.location.hash}`,
      );
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const seo = {
      home: {
        title: "Business IT Solutions in Vadodara & Gujarat | AmirashX",
        description:
          "Business IT solutions in Vadodara and Gujarat: cloud, business email, cybersecurity, networking and managed IT support for growing businesses.",
      },
      about: {
        title: "About AmirashX | Business IT Solutions in Vadodara",
        description:
          "Learn how AmirashX helps growing businesses across Vadodara and Gujarat plan, secure and manage practical business IT.",
      },
      services: {
        title: "Business IT Services in Vadodara & Gujarat | AmirashX",
        description:
          "Explore business email, cloud servers, networking, cybersecurity and managed IT support from AmirashX in Vadodara and Gujarat.",
      },
      contact: {
        title: "Contact AmirashX | IT Support in Vadodara & Gujarat",
        description:
          "Contact AmirashX in Vadodara for business IT services, cloud, networking, cybersecurity and ongoing IT support across Gujarat.",
      },
    };
    document.title = seo[activePage].title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", seo[activePage].description);
    const canonicalPath = activePage === "home" ? "/" : `/${activePage}`;
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `https://www.amirashx.com${canonicalPath}`);

    const hashIndex = currentLocation.indexOf("#");
    const anchor = hashIndex < 0 ? "" : decodeURIComponent(currentLocation.slice(hashIndex + 1));
    const frame = window.requestAnimationFrame(() => {
      if (anchor) {
        document.getElementById(anchor)?.scrollIntoView();
      } else {
        window.scrollTo({ top: 0 });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activePage, currentLocation]);

  return (
    <div onClick={handleInternalNavigation}>
      <Header activePage={activePage} />
      <main className={`${activePage}-page`}>
        {activePage === "about" ? (
          <AboutPage />
        ) : activePage === "services" ? (
          <ServicesPage />
        ) : activePage === "contact" ? (
          <ContactPage />
        ) : (
          <>
            <Hero />
            <Services />
            <Approach />
            <Industries />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer activePage={activePage} />
      <WhatsAppButton />
    </div>
  );
}
