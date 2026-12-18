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
          <h1>{page.title}</h1>
          <p className="lead">{page.intro}</p>
        </Rise>
      </section>

      {page.blocks.length > 0 && (
        <section>
          {page.blocks.map((b) => (
            <article key={b.heading} className="block">
              <h2>{b.heading}</h2>
              <p>{b.text}</p>
            </article>
          ))}
        </section>
      )}

      {page.show === "about" && <AboutSections />}
      {page.show === "programs" && (
        <section>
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
        <section>
          <ProgramDetail program={program} />
        </section>
      )}
    </>
  );
}
