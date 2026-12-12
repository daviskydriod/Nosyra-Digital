import { imageSrc } from "@/lib/image";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Instagram, LayoutGrid } from "lucide-react";
import { Link } from "@/lib/navigation";
import Layout from "@/components/layout/Layout";
import { projects } from "@/data/projectsData";

const filters = ["All work", "Web & Digital", "Creative Content"] as const;
type Filter = (typeof filters)[number];

const Portfolio = () => {
  const [filter, setFilter] = useState<Filter>("All work");
  const [industry, setIndustry] = useState<string>("All industries");

  const web = useMemo(() => projects.filter((p) => p.type === "web"), []);
  const social = useMemo(() => projects.filter((p) => p.type === "social"), []);

  const industries = useMemo(() => {
    const counts = new Map<string, number>();
    web.forEach((p) => {
      const key = p.category.split("/")[0].trim();
      counts.set(key, (counts.get(key) ?? 0) + 1);
    });
    return ["All industries", ...[...counts.keys()].sort()];
  }, [web]);

  const visibleWeb = useMemo(
    () =>
      industry === "All industries"
        ? web
        : web.filter((p) => p.category.split("/")[0].trim() === industry),
    [web, industry],
  );

  const showWeb = filter !== "Creative Content";
  const showSocial = filter !== "Web & Digital";

  const stats = [
    { value: projects.length, label: "Projects" },
    { value: web.length, label: "Web & digital" },
    { value: social.length, label: "Creative kits" },
    { value: industries.length - 1, label: "Industries" },
  ];

  return (
    <Layout>
      <section className="border-b border-border/60 pt-32 lg:pt-44">
        <div className="mx-auto max-w-7xl px-5 pb-16 lg:px-10 lg:pb-24">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[.25em] text-cyan">
                Portfolio / Selected work
              </span>
              <h1 className="mt-6 max-w-3xl text-[clamp(3.8rem,9vw,9.5rem)] font-semibold leading-[.8] tracking-[-.08em] text-foreground">
                Selected
                <br />
                <span className="text-cyan">work.</span>
              </h1>
            </div>
            <div className="border-t border-border/60 pt-5 lg:mb-2">
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                Websites, digital catalogues, and supporting creative work built
                to make businesses easier to understand and choose. Every project
                below opens a full case study.
              </p>
              <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter work by type">
                {filters.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={filter === item}
                    onClick={() => setFilter(item)}
                    className={`rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[.18em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                      filter === item
                        ? "border-cyan bg-cyan text-primary-foreground"
                        : "border-border text-muted-foreground hover:border-cyan/60 hover:text-foreground"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/60">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border/60 px-5 sm:grid-cols-4 lg:px-10">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-5 font-mono text-[10px] uppercase tracking-[.2em] text-muted-foreground ${
                  i > 0 ? "pl-4 lg:pl-8" : ""
                } ${i >= 2 ? "border-t border-border/60 sm:border-t-0" : ""}`}
              >
                <span className="block text-3xl font-semibold tracking-normal text-foreground">
                  {stat.value}
                </span>
                {stat.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-10 lg:py-24">
        <AnimatePresence mode="popLayout">
          {showWeb && (
            <motion.section
              key="web"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-6 flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[.25em] text-cyan">
                  Web &amp; digital experiences
                </span>
                <span className="h-px flex-1 bg-border/70" />
                <span className="font-mono text-[10px] text-muted-foreground">
                  {visibleWeb.length} of {web.length} projects
                </span>
              </div>

              <div
                className="mb-10 flex flex-wrap gap-2"
                role="group"
                aria-label="Filter web projects by industry"
              >
                {industries.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={industry === item}
                    onClick={() => setIndustry(item)}
                    className={`rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[.14em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                      industry === item
                        ? "border-[#16324F] bg-[#16324F] text-white"
                        : "border-border text-muted-foreground hover:border-cyan/60 hover:text-foreground"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {visibleWeb.length === 0 ? (
                <div className="border border-border bg-card p-10 text-center">
                  <p className="text-sm text-muted-foreground">
                    No projects in this industry yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIndustry("All industries")}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-cyan-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    View all web projects <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
                  {visibleWeb.map((project, i) => (
                    <WorkCard
                      key={project.id}
                      project={project}
                      className={
                        i === 0 && industry === "All industries"
                          ? "lg:col-span-7 lg:row-span-2"
                          : "lg:col-span-5"
                      }
                      lead={i === 0 && industry === "All industries"}
                    />
                  ))}
                </div>
              )}
            </motion.section>
          )}

          {showSocial && (
            <motion.section
              key="social"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              className="mt-24"
            >
              <div className="mb-8 flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[.25em] text-cyan">
                  Additional creative services
                </span>
                <span className="h-px flex-1 bg-border/70" />
                <span className="font-mono text-[10px] text-muted-foreground">
                  {social.length} content kits
                </span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {social.map((project) => (
                  <SocialCard key={project.id} project={project} />
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        <section className="mt-24 bg-[#16324F] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[.25em] text-[#29B6E8]">
                Your business next
              </span>
              <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[.95] tracking-[-.04em] sm:text-5xl">
                Want a website that works as hard as these?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Tell us about your business and we will show you the clearest
                next step, with no obligation.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#29B6E8] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#16324F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
};

const preloadImage = (src: string) => {
  if (typeof window === "undefined") return;
  const img = new window.Image();
  img.decoding = "async";
  img.src = src;
};

const WorkCard = ({
  project,
  className,
  lead = false,
}: {
  project: (typeof projects)[number];
  className: string;
  lead?: boolean;
}) => (
  <motion.article
    layout
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    className={`${className} group overflow-hidden border border-border bg-card transition-colors hover:border-cyan/50`}
  >
    <Link
      to={`/portfolio/${project.slug}`}
      prefetch
      onMouseEnter={() => preloadImage(imageSrc(project.image))}
      onFocus={() => preloadImage(imageSrc(project.image))}
      onTouchStart={() => preloadImage(imageSrc(project.image))}
      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan"
      aria-label={`View the ${project.title} case study`}
    >
      <div
        className={`relative overflow-hidden ${
          lead ? "aspect-[4/3] lg:aspect-auto lg:h-[620px]" : "aspect-[4/3]"
        }`}
      >
        <img
          src={imageSrc(project.image)}
          alt={`${project.title} website preview`}
          loading={lead ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={lead ? "high" : "auto"}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#16324F]/45 transition group-hover:bg-[#16324F]/30" />
        {"year" in project && project.year ? (
          <span className="absolute right-4 top-4 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[.18em] text-[#16324F]">
            {project.year}
          </span>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-7">
          <div>
            <span className="text-xs font-medium uppercase tracking-[.18em] text-white/75">
              {project.category}
            </span>
            <h2
              className={`${
                lead ? "text-4xl lg:text-6xl" : "text-2xl lg:text-3xl"
              } mt-2 max-w-xl font-semibold leading-[.92] tracking-[-.06em] text-white`}
            >
              {project.title}
            </h2>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#29B6E8] text-white transition group-hover:bg-white group-hover:text-[#16324F]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
    <div className="p-5 lg:p-7">
      <p className="text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      {"services" in project && project.services?.length ? (
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">
          {project.services.slice(0, 3).join("  ·  ")}
        </p>
      ) : null}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="border border-border px-2 py-1 text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          to={`/portfolio/${project.slug}`}
          prefetch
          onMouseEnter={() => preloadImage(imageSrc(project.image))}
          onFocus={() => preloadImage(imageSrc(project.image))}
          onTouchStart={() => preloadImage(imageSrc(project.image))}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-cyan px-4 py-2 text-xs font-semibold text-white transition hover:bg-cyan-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2"
        >
          View case study <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  </motion.article>
);

const SocialCard = ({ project }: { project: (typeof projects)[number] }) => {
  const gallery = (project as any).gallery ?? [project.image];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="group overflow-hidden border border-border bg-card transition-colors hover:border-cyan/50"
    >
      <Link
        to={`/portfolio/${project.slug}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan"
        aria-label={`View the ${project.title} content kit`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <div className="grid h-full grid-cols-3 gap-1">
            {gallery.slice(0, 3).map((img: string, i: number) => (
              <img
                key={i}
                src={imageSrc(img)}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            ))}
          </div>
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 backdrop-blur">
            <Instagram className="h-4 w-4 text-white" />
          </span>
        </div>
      </Link>
      <div className="p-5">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.18em] text-cyan">
          <LayoutGrid className="h-3 w-3" /> Content kit
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-[-.04em] text-foreground">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <Link
          to={`/portfolio/${project.slug}`}
          className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full border border-cyan px-4 py-2 text-xs font-semibold text-cyan transition hover:bg-cyan hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2"
        >
          View Project <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
};

export default Portfolio;
