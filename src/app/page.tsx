import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Factory,
  Gauge,
  MapPin,
  PhoneCall,
  RotateCcw,
  ShieldCheck,
  Truck,
  Wrench,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const heroImage =
  "https://images.unsplash.com/photo-1720670996646-2f5d69a10ee7?auto=format&fit=crop&w=2400&q=82";
const workshopImage =
  "https://images.unsplash.com/photo-1513828742140-ccaa28f3eda0?auto=format&fit=crop&w=1400&q=82";

const services: Array<{
  title: string;
  body: string;
  icon: LucideIcon;
}> = [
  {
    title: "Special motor manufacture",
    body: "One-off motors and pump assemblies built to customer specification when standard equipment does not fit the job.",
    icon: Factory
  },
  {
    title: "Motor modifications",
    body: "Stainless steel shafts, brakes, encoders, forced ventilation, special mountings and winding changes.",
    icon: Wrench
  },
  {
    title: "AC/DC repair and rewind",
    body: "Stator and armature rewinds, damaged part remanufacture, bearing housings and shaft repairs.",
    icon: RotateCcw
  },
  {
    title: "Pump supply and repair",
    body: "Pump manufacture, supply, repair and refit support for industrial plant and production environments.",
    icon: Gauge
  },
  {
    title: "Site work",
    body: "Removal and refitting of pumps and motors with practical support for planned maintenance or breakdowns.",
    icon: Truck
  },
  {
    title: "Standard motor supply",
    body: "Reliable sourcing of standard motors alongside bespoke engineering work and workshop support.",
    icon: Zap
  }
];

const equipment = [
  "Forced ventilation units",
  "Furnace motors",
  "Brake motors",
  "Coolant pumps",
  "Grinding spindles",
  "Custom drive shafts"
];

const sectors = [
  "Steel",
  "Sugar",
  "Power generation",
  "Rolls-Royce supply chains",
  "Local authorities",
  "Food production",
  "Machine tools",
  "Textile and print"
];

export default function Home() {
  return (
    <main>
      <header className="site-header" aria-label="Site header">
        <a className="brand" href="#top" aria-label="Electropower Engineering home">
          <span className="brand-mark" aria-hidden="true">
            EP
          </span>
          <span>
            <strong>Electropower</strong>
            <small>Engineering</small>
          </span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-call" href="tel:+441422379570">
          <PhoneCall size={18} aria-hidden="true" />
          <span>01422 379570</span>
        </a>
      </header>

      <section className="hero" id="top">
        <Image
          src={heroImage}
          alt="Large blue industrial rotating machine in a workshop"
          fill
          priority
          className="hero-image"
          sizes="100vw"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow">Specialists in electric rotating machines</p>
          <h1>Electropower Engineering</h1>
          <p className="hero-lede">
            Family-owned electric motor and pump specialists serving industry
            nationwide from Halifax, West Yorkshire.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="tel:+441422379570">
              <PhoneCall size={20} aria-hidden="true" />
              Call 01422 379570
            </a>
            <a className="button button-secondary" href="#services">
              View services
              <ArrowRight size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="proof-band" aria-label="Company highlights">
        <div>
          <strong>60+ years</strong>
          <span>family-owned engineering experience</span>
        </div>
        <div>
          <strong>Nationwide</strong>
          <span>motor and pump service support</span>
        </div>
        <div>
          <strong>Custom</strong>
          <span>manufacture, modifications and repairs</span>
        </div>
      </section>

      <section className="section intro-section" aria-labelledby="intro-title">
        <div className="section-kicker">What we do</div>
        <div className="intro-grid">
          <div>
            <h2 id="intro-title">
              Practical workshop expertise for industrial motors and pumps.
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              Electropower manufactures special motors and pumps to customer
              specification, modifies standard equipment, and repairs AC/DC
              rotating machines for demanding production environments.
            </p>
            <p>
              The work is hands-on and exacting: rewinds, shafts, bearing
              housings, brake units, encoders, forced ventilation, mountings and
              site refits handled by people who understand the equipment.
            </p>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <div>
            <div className="section-kicker">Services</div>
            <h2 id="services-title">Built for repair, manufacture and modification.</h2>
          </div>
          <p>
            From one-off specials to planned maintenance, the service range
            covers the core equipment that keeps industrial sites moving.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <span className="card-icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="capability-band" id="capabilities" aria-labelledby="capability-title">
        <div className="capability-image">
          <Image
            src={workshopImage}
            alt="Industrial pipework, pumps and electric motors in a clean manufacturing environment"
            fill
            sizes="(max-width: 900px) 100vw, 44vw"
          />
        </div>
        <div className="capability-copy">
          <div className="section-kicker">Capabilities</div>
          <h2 id="capability-title">Bespoke parts, engineered fits and reliable refits.</h2>
          <p>
            When equipment is obsolete, damaged or simply wrong for the site,
            Electropower can adapt the machine rather than forcing a compromise.
          </p>
          <div className="capability-list">
            {equipment.map((item) => (
              <span key={item}>
                <CheckCircle2 size={18} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section quality-section" aria-labelledby="quality-title">
        <div className="quality-panel">
          <BadgeCheck size={34} aria-hidden="true" />
          <div>
            <p className="quote">Quality is remembered long after the price is forgotten.</p>
            <h2 id="quality-title">A long-standing engineering partner for British industry.</h2>
          </div>
        </div>
      </section>

      <section className="section sectors-section" aria-labelledby="sectors-title">
        <div>
          <div className="section-kicker">Industries served</div>
          <h2 id="sectors-title">Trusted across production, public services and specialist supply chains.</h2>
        </div>
        <div className="sector-grid">
          {sectors.map((sector) => (
            <div className="sector-item" key={sector}>
              <ShieldCheck size={20} aria-hidden="true" />
              <span>{sector}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-copy">
          <div className="section-kicker">Contact</div>
          <h2 id="contact-title">Talk to Peter Rhodes about your motor or pump requirement.</h2>
          <p>
            Send the specification, describe the fault, or call to discuss a
            modification, rewind, repair or site refit.
          </p>
        </div>
        <div className="contact-details" aria-label="Electropower Engineering contact details">
          <a href="tel:+441422379570">
            <PhoneCall size={22} aria-hidden="true" />
            <span>
              <strong>Telephone</strong>
              01422 379570
            </span>
          </a>
          <div>
            <Factory size={22} aria-hidden="true" />
            <span>
              <strong>Fax</strong>
              01422 400105
            </span>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Brian%20Royd%20Mills%2C%20Saddleworth%20Road%2C%20Greetland%2C%20Halifax%2C%20HX4%208NF"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={22} aria-hidden="true" />
            <span>
              <strong>Workshop</strong>
              Brian Royd Mills, Saddleworth Road, Greetland, Halifax, HX4 8NF
            </span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <p>Electropower Engineering</p>
        <p>Specialists in electric rotating machines.</p>
      </footer>
    </main>
  );
}
