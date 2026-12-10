import BlurText from "@/components/BlurText";
import Navbar from "@/components/navbar";
import SpotlightCard from "@/components/SpotlightCard";
import { getRecentArticles } from "@/data/articles";
import { DATA } from "@/data/resume";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  url: DATA.url,
  image: `${DATA.url}${DATA.avatarUrl}`,
  jobTitle: "React and Django Developer",
  description: DATA.metaDescription,
  email: DATA.contact.email,
  worksFor: { "@type": "Organization", name: "Ctrl Bits", url: "https://ctrlbits.com" },
  address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "Nepal" },
  sameAs: [DATA.contact.social.GitHub.url, DATA.contact.social.LinkedIn.url, DATA.contact.social.Instagram.url],
  knowsAbout: [
    "React",
    "React Native",
    "Next.js",
    "JavaScript",
    "Python",
    "Django",
    "Django REST Framework",
    "REST API design",
    "PostgreSQL",
    "MySQL",
    "Docker",
    "Linux",
    "Full-stack web development",
  ],
};

export default async function Page() {
  const articles = await getRecentArticles();

  return (
    <main className="mx-auto min-h-screen w-full min-w-0 pb-28 max-w-6xl px-5 text-foreground sm:px-8 lg:px-12">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />

      <Navbar />

      <section id="home" className="grid min-w-0 grid-cols-1 gap-10 border-b border-border py-14 sm:py-20 md:grid-cols-[1.2fr_.8fr] md:items-center md:gap-14 lg:py-24">
        <div className="min-w-0">
          <p className="mb-5 text-xs font-medium uppercase tracking-[.16em] text-muted-foreground">📍Kathmandu, Nepal</p>
          <h1 className="text-5xl font-semibold leading-[.98] tracking-[-.065em] sm:text-6xl lg:text-7xl">{DATA.name}</h1>
          <p className="mt-6 w-full max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{DATA.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="#work" className="rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80">Selected work</Link>
            <Link href={`mailto:${DATA.contact.email}`} className="rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted">Get in touch</Link>
          </div>
          <p className="mt-8 text-xs text-muted-foreground">Founder at <Link className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground" href="https://ctrlbits.com" target="_blank" rel="noreferrer">Ctrl Bits</Link></p>
        </div>
        <figure className="mx-auto w-full min-w-0 max-w-sm md:justify-self-end">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
            <Image src={DATA.avatarUrl} alt={DATA.name} fill priority sizes="(max-width: 768px) 80vw, 32vw" className="object-cover object-center" />
          </div>
        </figure>
      </section>

      <section id="work" className="border-b border-border py-16 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div><p className="mb-2 text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">Selected work</p><div role="heading" aria-level={2} className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl"><BlurText text="Projects" className="flex flex-wrap" animateBy="words" trigger="hover" delay={60} stepDuration={0.22} distance={6} blur={3} /></div></div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">A selection of products and client work I&apos;ve helped build.</p>
        </div>
        <div className="columns-1 gap-5 md:columns-2">
          {DATA.projects.map((project) => (
            <SpotlightCard key={project.title} theme="system" spotlightColor="rgba(60, 78, 54, 0.34)" intensity={0.16} spotlightSize={220} softness={0.82} flare={false} grain={0.04} className="mb-5 inline-block w-full break-inside-avoid !rounded-2xl !p-0">
              <div className="relative z-[2]">
                {project.image && (
                  <Link href={project.href} target={project.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={`Open ${project.title}`} className="group block">
                    <div className="relative aspect-[1.75] overflow-hidden rounded-t-2xl bg-muted">
                      <Image src={project.image} alt={`${project.title} screenshot`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
                    </div>
                  </Link>
                )}
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>{project.dates && <p className="text-[10px] uppercase tracking-[.12em] text-muted-foreground">{project.dates}</p>}<h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{project.title}</h3></div>
                    {project.href !== "#" && <span className="pt-1 text-sm text-muted-foreground" aria-hidden="true">↗</span>}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{project.technologies.slice(0, 5).map((technology) => <span key={technology} className="rounded-full border border-border px-2.5 py-1 text-[10px] text-muted-foreground">{technology}</span>)}</div>
                  {!!project.links?.length && <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4">{project.links.map((link) => <Link key={link.type} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:underline">{link.icon}{link.type} ↗</Link>)}</div>}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section id="experience" className="border-b border-border py-16 sm:py-20">
        <div className="mb-8">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">Experience</p>
          <h2 className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl">Work history.</h2>
        </div>
        <div className="grid gap-x-10 md:grid-cols-2">
          {DATA.experience.map((item) => <article key={`${item.company}-${item.start}`} className="grid grid-cols-[1fr_auto] gap-4 border-t border-border py-4"><div><h3 className="text-sm font-medium text-foreground">{item.company}</h3><p className="mt-1 text-xs text-muted-foreground">{item.role}</p></div><p className="text-right text-[10px] leading-5 text-muted-foreground">{item.start}<br />{item.end}</p></article>)}
        </div>
      </section>

      <section id="about" className="grid gap-10 border-b border-border py-16 sm:py-20 md:grid-cols-[.7fr_1.3fr] md:gap-16">
        <div><p className="mb-2 text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">Profile</p><h2 className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl">A bit about me.</h2></div>
        <div>
          <Markdown className="space-y-4 text-base leading-8 text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-4">{DATA.summary}</Markdown>
          <div className="mt-8 border-t border-border pt-6">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.16em] text-muted-foreground">Tools &amp; skills</p>
            <div className="grid gap-5 sm:grid-cols-2">
              {DATA.skillGroups.map((group) => (
                <div key={group.category} className={group.category === "Practices" ? "sm:col-span-2" : undefined}>
                  <h3 className="mb-2 text-xs font-semibold text-foreground">{group.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => <span key={skill} className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-foreground">{skill}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="border-b border-border py-16 sm:py-20">
        <div className="mb-8">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">Education</p>
          <h2 className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl">Education.</h2>
        </div>
        <div className="grid gap-x-10 md:grid-cols-2">
          {DATA.education.map((item) => <article key={item.school} className="grid grid-cols-[1fr_auto] gap-4 border-t border-border py-4"><div><h3 className="text-sm font-medium text-foreground">{item.school}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{item.degree}</p></div><p className="text-right text-[10px] leading-5 text-muted-foreground">{item.start}<br />{item.end}</p></article>)}
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mb-8">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">Certifications</p>
          <h2 className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl">Courses and credentials.</h2>
        </div>
        <div className="grid gap-x-8 sm:grid-cols-2">
          {DATA.certifications.map((certification) => (
            <p key={certification} className="border-t border-border py-4 text-sm leading-6 text-muted-foreground">
              {certification}
            </p>
          ))}
        </div>
      </section>

      {articles.length > 0 && (
        <section id="writing" className="border-b border-border py-16 sm:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div>
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">From the blog</p>
              <h2 className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl">Recent writing.</h2>
            </div>
            <Link href="https://fr.abiralale.com.np" target="_blank" rel="noreferrer" className="text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
              View all articles
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {articles.map((article) => {
              const articleUrl = `https://fr.abiralale.com.np/posts/${encodeURIComponent(article.slug)}`;
              const publishedDate = new Intl.DateTimeFormat("en", {
                month: "short",
                day: "numeric",
                year: "numeric",
                timeZone: "Asia/Kathmandu",
              }).format(new Date(article.published_at));

              return (
                <SpotlightCard key={article.id} theme="system" spotlightColor="rgba(60, 78, 54, 0.34)" intensity={0.14} spotlightSize={200} softness={0.82} flare={false} className="!rounded-2xl !p-0">
                  <article className="relative z-[2] h-full">
                    <Link href={articleUrl} target="_blank" rel="noreferrer" aria-label={`Read ${article.title}`} className="group block">
                      {article.cover_image ? (
                        <div className="relative aspect-[1.8] overflow-hidden rounded-t-2xl bg-muted">
                          <Image src={article.cover_image} alt={`${article.title} cover`} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                        </div>
                      ) : (
                        <div className="flex aspect-[1.8] items-center justify-center rounded-t-2xl bg-muted">
                          <span className="text-xs font-medium uppercase tracking-[.16em] text-muted-foreground">{article.category?.name ?? "Writing"}</span>
                        </div>
                      )}
                    </Link>
                    <div className="p-5 sm:p-6">
                      <p className="text-[10px] font-medium uppercase tracking-[.12em] text-muted-foreground">{article.category?.name ?? "Article"} / {publishedDate} / {article.reading_time} min read</p>
                      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground">{article.title}</h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
                      <Link href={articleUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex text-xs font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">Read article</Link>
                    </div>
                  </article>
                </SpotlightCard>
              );
            })}
          </div>
        </section>
      )}

      <section id="contact" className="flex flex-col gap-6 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-20">
        <div><p className="mb-2 text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">Contact</p><h2 className="text-4xl font-semibold tracking-[-.06em] sm:text-5xl">Get in touch.👋</h2><p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">For projects, questions, or just to say hello.</p></div>
        <div className="flex flex-col gap-4 sm:items-end"><Link href={`mailto:${DATA.contact.email}`} className="text-lg font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">{DATA.contact.email}</Link><div className="flex flex-wrap gap-x-5 gap-y-2">{Object.entries(DATA.contact.social).filter(([name]) => name !== "Email").map(([name, social]) => <Link key={name} href={social.url} target="_blank" rel="noreferrer" className="text-xs text-muted-foreground hover:text-foreground">{name} ↗</Link>)}</div></div>
      </section>

      <footer className="flex flex-wrap justify-between gap-3 border-t border-border py-5 text-[10px] text-muted-foreground"><span>&copy; {new Date().getFullYear()} {DATA.name}</span><Link href="#home" className="hover:text-foreground">Back to top</Link></footer>
    </main>
  );
}
