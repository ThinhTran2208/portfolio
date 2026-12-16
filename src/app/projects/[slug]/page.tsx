import { readFile } from "node:fs/promises";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import Readme from "@/components/Readme";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project ? project.title + " | Tran Tan Thinh" : "Project not found",
    description: project?.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const snapshot = project.readme;
  const { caseStudy, image } = project;
  const presentationUrl = caseStudy?.driveVideoId
    ? `https://drive.google.com/file/d/${caseStudy.driveVideoId}`
    : null;

  const content = project.readme
    ? await readFile(
        path.join(
          process.cwd(),
          "src/content/projects",
          project.slug,
          "README.md",
        ),
        "utf8",
      )
    : null;

  return (
    <SiteShell>
      <header className="page-intro project-detail-header">
        <Link className="back-link" href="/works">
          ← Back to Projects
        </Link>
        <h1>{project.title}</h1>
        {project.subtitle && <p className="subtitle">{project.subtitle}</p>}
        <p>{project.description}</p>
        <p className="technologies">{project.technologies.join(" · ")}</p>
        {project.github && (
          <a
            className="small"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub{project.githubPrivate && " (private repository)"}{" "}
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </header>
      {caseStudy && (
        <div className="project-case-study">
          <dl className="project-facts">
            {caseStudy.facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {image && (
            <figure className="project-cover">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width ?? 300}
                height={image.height ?? 180}
                sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 832px) calc(100vw - 64px), 768px"
              />
              <figcaption>{caseStudy.imageCaption}</figcaption>
            </figure>
          )}
          {presentationUrl && (
            <section className="project-video">
              <h2>Presentation video</h2>
              <iframe
                src={`${presentationUrl}/preview`}
                title={`${project.title} presentation`}
                loading="lazy"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
              <a
                className="small"
                href={`${presentationUrl}/view`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Drive <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </section>
          )}
          {caseStudy.sections.map(({ title, body }) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>
      )}
      {content && snapshot && (
        <>
          <div className="readme-meta">
            <span>
              {snapshot.sourceLanguage === "vi"
                ? "English translation · Source snapshot from "
                : "Repository README · Snapshot from "}
              {snapshot.branch} · {snapshot.capturedAt}
            </span>
            {snapshot.sourceLanguage === "vi" ? (
              <a
                href={
                  "https://github.com/" +
                  snapshot.repository +
                  "/blob/" +
                  snapshot.branch +
                  "/" +
                  snapshot.readmePath
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Original README (Vietnamese) ↗
              </a>
            ) : snapshot.isPrivate ? (
              <span>Repository links require GitHub access.</span>
            ) : null}
          </div>
          <Readme content={content} snapshot={snapshot} />
        </>
      )}
    </SiteShell>
  );
}
