import {
  siteConfig,
  skills,
  projects,
  experience,
  education,
  certifications,
  hobbies,
  currentYear,
} from "@/lib/content";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";

const skillLabels = {
  frontend: "Front-end",
  mobile: "Mobile",
  backend: "Back-end",
  tools: "Tooling",
};

const contactRows = [
  { label: "GitHub", value: "github.com/tom-abella", href: siteConfig.social.github },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/tom-leonard-abella",
    href: siteConfig.social.linkedin,
  },
];

function SectionHead({ index, title, note }) {
  return (
    <header className="mb-10 border-t border-rule pt-5 sm:mb-12">
      <div className="grid gap-x-8 gap-y-2 sm:grid-cols-[11rem_1fr]">
        <p className="eyebrow whitespace-nowrap pt-2">{index}</p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="font-serif text-[clamp(2rem,4.2vw,3rem)] leading-[0.95]">
            {title}
          </h2>
          {note && <p className="eyebrow basis-full sm:basis-auto">{note}</p>}
        </div>
      </div>
    </header>
  );
}

function Details({ items }) {
  return (
    <ul className="mt-7 border-t border-rule">
      {items.map((item) => (
        <li key={item.name} className="border-b border-rule py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="text-[0.9375rem] font-medium text-ink">{item.name}</p>
            <div className="flex flex-wrap gap-4">
              {item.links.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {link.name} ↗
                </a>
              ))}
            </div>
          </div>
          <p className="mt-1 text-[0.875rem] leading-relaxed text-muted">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main id="top">
      <Navbar />

      {/* Hero */}
      <section className="wrap pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-4">
          <p className="eyebrow">Selected work &amp; experience</p>
          <p className="eyebrow">Manila, Philippines — open to work</p>
        </div>

        <div className="grid gap-12 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <h1 className="font-serif text-[clamp(3rem,6.8vw,5rem)] leading-[0.88] tracking-[-0.02em]">
              Tom Leonard
              <br />
              <em className="text-accent">Abella</em>
            </h1>

            <p className="eyebrow mt-8 text-ink">Software Developer</p>

            <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-[1.7] text-muted">
              {siteConfig.description}
            </p>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-7 gap-y-3">
              <a href="#projects" className="link text-[0.9375rem] font-medium">
                View selected work
              </a>
              <a
                href="/resume.pdf"
                download="Tom Leonard Abella - Resume.pdf"
                className="link text-[0.9375rem]"
              >
                Download résumé
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="link text-[0.9375rem]"
              >
                Email
              </a>
            </div>
          </div>

          <figure className="lg:mt-2">
            <div className="overflow-hidden border border-rule bg-tint p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mirror-selfie.jpg"
                alt={siteConfig.name}
                className="aspect-[4/5] w-full scale-[1.18] object-cover object-[50%_32%]"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <span className="eyebrow">Portrait</span>
              <span className="eyebrow">Fig. 00</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* About */}
      <section id="about" className="wrap py-16 sm:py-20">
        <SectionHead index="01 — About" title="About" note="Three years in production" />

        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div className="max-w-[60ch] space-y-5 text-[1.0625rem] leading-[1.75] text-muted">
            <p className="sm:first-letter:float-left sm:first-letter:mr-3 sm:first-letter:font-serif sm:first-letter:text-[3.4rem] sm:first-letter:leading-[0.8] sm:first-letter:text-ink">
              Building and maintaining production web and mobile applications for
              over three years, from architecture and feature development through
              deployment and release management. I work across the whole lifecycle,
              which means I care as much about how something ships as how it looks.
            </p>
            <p>
              I specialize in{" "}
              <span className="font-medium text-ink">
                React, Next.js, and Tailwind CSS
              </span>
              , with hands-on experience in{" "}
              <span className="font-medium text-ink">
                React Native, TanStack Query, and Zustand
              </span>
              . I have led backend migrations, built CI/CD pipelines for mobile
              releases, and managed deployments across the App Store and Google Play.
            </p>
            <p>
              Outside of client work I contribute to community projects through
              non-profit web development, and I keep a small stack of prototypes
              running to learn things the slow way.
            </p>
          </div>

          <dl className="self-start border-t border-rule text-sm">
            {[
              ["Based in", "Manila, Philippines"],
              ["Focus", "Front-end & mobile"],
              ["Experience", "3+ years, production"],
              ["Currently", "Lead Developer, XUREDEAL"],
              ["Availability", "Open to new work"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-6 border-b border-rule py-3"
              >
                <dt className="eyebrow">{label}</dt>
                <dd className="text-right text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="wrap py-16 sm:py-20">
        <SectionHead
          index="02 — Projects"
          title="Selected projects"
          note={`${projects.length} entries`}
        />

        <div>
          {projects.map((project, i) => {
            const details = project.deliverables
              ? project.deliverables
              : project.features?.map((f) => ({
                  name: f.name,
                  description: f.description,
                  links: [{ name: "View", url: f.link }],
                }));

            return (
              <article
                key={project.title}
                className="grid gap-8 border-t border-rule py-10 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12 lg:py-12"
              >
                <div className="lg:col-span-7">
                  <p className="eyebrow mb-3">
                    {String(i + 1).padStart(2, "0")} —{" "}
                    {String(projects.length).padStart(2, "0")}
                  </p>

                  <h3 className="font-serif text-3xl leading-[1.05] sm:text-4xl">
                    {project.title}
                  </h3>

                  {project.metrics && (
                    <p className="eyebrow mt-3 text-accent">{project.metrics}</p>
                  )}

                  <p className="mt-4 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-muted">
                    {project.description}
                  </p>

                  {details && <Details items={details} />}

                  <p className="eyebrow mt-6 text-ink">
                    {project.tech.join(" / ")}
                  </p>

                  {(project.github || project.live) && (
                    <div className="mt-4 flex flex-wrap gap-6">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link text-[0.9375rem] font-medium"
                        >
                          Source ↗
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link text-[0.9375rem] font-medium"
                        >
                          Live site ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <figure className="lg:col-span-5">
                  <div className="border border-rule bg-tint p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} interface`}
                      className="aspect-video w-full object-contain"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="eyebrow">
                      Fig. {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="eyebrow">{project.tech[0]}</span>
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="wrap py-16 sm:py-20">
        <SectionHead
          index="03 — Skills"
          title="What I work with"
          note="Front-end is home base"
        />

        <dl className="border-t border-rule">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[10rem_1fr] sm:gap-8"
            >
              <dt className="eyebrow pt-1">{skillLabels[category] ?? category}</dt>
              <dd className="text-[0.9875rem] leading-[1.9] text-ink">
                {items.join("  ·  ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Experience */}
      <section id="experience" className="wrap py-16 sm:py-20">
        <SectionHead
          index="04 — Experience"
          title="Where I've worked"
          note="2023 — present"
        />

        <ol className="border-t border-rule">
          {experience.map((job) => (
            <li
              key={`${job.title}-${job.period}`}
              className="grid gap-3 border-b border-rule py-8 sm:grid-cols-[12rem_1fr] sm:gap-8"
            >
              <p className="eyebrow pt-1">{job.period}</p>
              <div>
                <h3 className="text-[1.0625rem] font-medium leading-snug text-ink">
                  {job.title}
                </h3>
                <p className="mt-1 text-sm text-accent">{job.company}</p>
                <ul className="mt-4 max-w-[72ch] space-y-1.5">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted"
                    >
                      <span aria-hidden="true" className="select-none text-rule">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Education */}
      <section id="education" className="wrap py-16 sm:py-20">
        <SectionHead index="05 — Education" title="Education" />

        <ol className="border-t border-rule">
          {education.map((item) => (
            <li
              key={item.degree}
              className="grid gap-2 border-b border-rule py-6 sm:grid-cols-[12rem_1fr] sm:gap-8"
            >
              <p className="eyebrow pt-1">{item.period}</p>
              <div>
                <h3 className="text-[1.0625rem] font-medium text-ink">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.school}</p>
                {item.detail && (
                  <p className="eyebrow mt-2">{item.detail}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Certifications */}
      <section id="certifications" className="wrap py-16 sm:py-20">
        <SectionHead
          index="06 — Certifications"
          title="Certifications"
          note="Click to view"
        />

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {certifications.map((cert) => (
            <a
              key={cert.name}
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="border border-rule bg-tint p-2 transition-colors duration-200 group-hover:border-ink/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-[0.875rem] leading-snug text-ink group-hover:text-accent">
                {cert.name}
              </p>
              <p className="mt-1 text-[0.75rem] text-muted">{cert.issuer}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Off-screen */}
      <section className="wrap py-16 sm:py-20">
        <SectionHead index="07 — Off-screen" title="When I'm not coding" />

        <ol className="grid gap-8 sm:grid-cols-3">
          {hobbies.map((hobby, i) => (
            <li key={hobby.label} className="border-t border-ink pt-3">
              <p className="eyebrow">0{i + 1}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink">
                {hobby.label}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Contact */}
      <section id="contact" className="wrap py-16 sm:py-24">
        <div className="grid gap-12 border-t border-rule pt-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">08 — Contact</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,6vw,4rem)] leading-[0.92]">
              Let&apos;s talk.
            </h2>
            <p className="mt-6 max-w-[40ch] text-[0.9375rem] leading-[1.7] text-muted">
              I&apos;m open to new opportunities and interesting projects. Send a
              note using the form, or write to me directly.
            </p>

            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-7 inline-block font-serif text-[clamp(1.35rem,3vw,1.85rem)] leading-tight text-accent underline decoration-1 underline-offset-[6px] transition-colors hover:decoration-2"
            >
              {siteConfig.email}
            </a>

            <dl className="mt-10 border-t border-rule">
              {contactRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-3"
                >
                  <dt className="eyebrow">{row.label}</dt>
                  <dd>
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link text-[0.875rem]"
                    >
                      {row.value} ↗
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-rule">
        <div className="wrap flex flex-col gap-3 py-8 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="eyebrow">
            {siteConfig.name} · {currentYear}
          </p>
          <a
            href="#top"
            className="eyebrow underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
