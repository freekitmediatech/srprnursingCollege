import { notFound } from "next/navigation";
import { pages, type Page } from "@/data/pages";
import { programs } from "@/data/programs";
import { Rise } from "@/components/Shell";
import {
  AboutSections,
  AdmissionsSections,
  CampusSection,
  ContactSection,
  FacultySection,
  ProgramDetail,
  ProgramList,
  RecognitionSection,
  StudentLifeSection,
} from "@/components/Blocks";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...Object.keys(pages).map((s) => ({ slug: [s] })),
    ...programs.map((p) => ({ slug: ["programmes", p.slug] })),
  ];
}

function find([a, b]: string[]) {
  const program = a === "programmes" ? programs.find((p) => p.slug === b) : undefined;
  const page: Page | undefined = b
    ? program && { title: program.name, intro: program.summary, blocks: [] }
    : pages[a];
  return { page, program };
}

export async function generateMetadata({ params }: Props) {
  return { title: find((await params).slug).page?.title };
}

export default async function Route({ params }: Props) {
  const { page, program } = find((await params).slug);
  if (!page) notFound();

  return (
    <>
      <section className="top">
        <Rise>
          <span className="label" style={{ color: "var(--teal)", marginBottom: "12px" }}>
            SRPR Nursing College
          </span>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 88px)", color: "var(--white)" }}>{page.title}</h1>
          <p className="lead">{page.intro}</p>
        </Rise>
      </section>

      {page.blocks.length > 0 && (
        <section className="page-section">
          {page.blocks.map((b) => (
            <article key={b.heading} className="block">
              <h2 className="sub-heading">{b.heading}</h2>
              <p>{b.text}</p>
            </article>
          ))}
        </section>
      )}

      {page.show === "about" && <AboutSections />}
      {page.show === "programs" && (
        <section className="page-section">
          <ProgramList />
        </section>
      )}
      {page.show === "admissions" && <AdmissionsSections />}
      {page.show === "faculty" && <FacultySection />}
      {page.show === "campus" && <CampusSection />}
      {page.show === "student-life" && <StudentLifeSection />}
      {page.show === "recognition" && <RecognitionSection />}
      {page.show === "contact" && <ContactSection />}
      {program && (
        <section className="page-section">
          <ProgramDetail program={program} />
        </section>
      )}
    </>
  );
}
